"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Plus,
    Pencil,
    Trash2,
    RefreshCw,
    Save,
    X,
    Search,
    Loader2,
    Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CollectionFormBody } from "@/components/admin/collection-form";
import {
    FORM_SCHEMAS,
    docToForm,
    formToDoc,
    resolveFields,
    titleCaseKey,
    type CollectionFormSchema,
    type FieldDef,
    type ResolvedForm,
} from "@/lib/admin/formSchemas";

interface Doc {
    id?: string;
    [key: string]: unknown;
}

const READONLY_FIELDS = new Set([
    "_id",
    "id",
    "createdAt",
    "updatedAt",
    "submittedAt",
]);

function prettyValue(value: unknown): string {
    if (value === null || value === undefined) return "—";
    if (typeof value === "object") return JSON.stringify(value);
    if (typeof value === "boolean") return String(value);
    return String(value);
}

/**
 * Builds the field list for a discriminator collection: the "Document Type"
 * selector prepended to either the fields of the selected kind or the
 * collection's default fields when no kind has been chosen yet.
 */
function buildKindFields(
    schema: CollectionFormSchema,
    kind: string
): FieldDef[] {
    const kindField: FieldDef = {
        key: schema.discriminator!.key,
        label: "Document Type",
        type: "select",
        options: Object.keys(schema.discriminator!.map).map((v) => ({
            value: v,
            label: titleCaseKey(v),
        })),
    };
    return [
        kindField,
        ...(schema.discriminator!.map[kind] ?? schema.fields),
    ];
}

/**
 * Builds the schema used for a brand-new document: for discriminator
 * collections (navigation, brands, locations, …) a "Document Type" selector
 * is prepended so the user can pick the kind before filling in its fields.
 */
function buildCreateSchema(
    schema: CollectionFormSchema | undefined
): CollectionFormSchema | undefined {
    if (!schema || !schema.discriminator) return schema;
    return { ...schema, fields: buildKindFields(schema, "") };
}

/** Strips the Mongo row identity (hex `id` / `_id`) from an API doc. */
function withoutIdentity(doc: Doc): Record<string, unknown> {
    const rest: Record<string, unknown> = { ...doc };
    delete rest.id;
    delete rest._id;
    return rest;
}

export default function CollectionAdminPage() {
    const params = useParams<{ collection: string }>();
    const router = useRouter();
    const collection = String(params.collection ?? "");
    const schema = FORM_SCHEMAS[collection];

    // Site config is a singleton and has a dedicated friendly settings page.
    useEffect(() => {
        if (collection === "siteConfig") {
            router.replace("/admin/site-config");
        }
    }, [collection, router]);

    const [docs, setDocs] = useState<Doc[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [editorOpen, setEditorOpen] = useState(false);
    const [editing, setEditing] = useState<Doc | null>(null);
    const [resolved, setResolved] = useState<ResolvedForm>({
        fields: [],
        meta: [],
    });
    const [draft, setDraft] = useState<Record<string, unknown>>({});
    const [draftError, setDraftError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);

    const load = useCallback(() => {
        setLoading(true);
        fetch(`/api/admin/${collection}`)
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || `Failed to load ${collection}`);
                }
                return res.json();
            })
            .then((body) => setDocs(Array.isArray(body.data) ? body.data : []))
            .catch((err: unknown) => {
                setNotice(
                    err instanceof Error ? err.message : "Failed to load collection"
                );
            })
            .finally(() => setLoading(false));
    }, [collection]);

    useEffect(() => {
        load();
    }, [load]);

    const openCreate = () => {
        const createSchema = buildCreateSchema(schema);
        const fields = resolveFields(createSchema, undefined, true).fields;
        setEditing(null);
        setResolved({ fields, meta: [] });
        setDraft(docToForm(fields, {}));
        setDraftError(null);
        setEditorOpen(true);
    };

    const openEdit = (doc: Doc) => {
        const rest = withoutIdentity(doc);
        const { fields, meta } = resolveFields(schema, rest, false);
        // The content `id` is shadowed by the Mongo row id in the API
        // response, so it is not recoverable (and immutable) on edit —
        // hide the field rather than offering an empty input that would
        // silently mint a new content id on save.
        const editable = fields.filter((f) => f.key !== "id");
        setEditing(doc);
        setResolved({
            fields: editable,
            meta: [
                ...(doc.id
                    ? [{ key: "row id", value: doc.id as unknown }]
                    : []),
                ...meta,
            ],
        });
        setDraft(docToForm(editable, rest));
        setDraftError(null);
        setEditorOpen(true);
    };

    const closeEditor = () => {
        setEditorOpen(false);
        setEditing(null);
        setResolved({ fields: [], meta: [] });
        setDraft({});
        setDraftError(null);
    };

    /**
     * While creating a discriminator document, changing "Document Type"
     * swaps the field set to the chosen kind's schema (keeping any fields the
     * user already typed that still apply).
     */
    const handleDraftChange = (next: Record<string, unknown>) => {
        setDraft(next);
        if (!editing && schema?.discriminator) {
            const kind = String(next[schema.discriminator.key] ?? "").trim();
            const fields = buildKindFields(schema, kind);
            const kept: Record<string, unknown> = {};
            for (const f of fields) {
                if (next[f.key] !== undefined) kept[f.key] = next[f.key];
            }
            setResolved({ fields, meta: [] });
            setDraft(docToForm(fields, kept));
        }
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        setDraftError(null);
        const base = editing ? withoutIdentity(editing) : {};
        let payload: Record<string, unknown>;
        try {
            payload = formToDoc(resolved.fields, draft, base);
        } catch {
            setDraftError("Something went wrong while preparing the document.");
            setSaving(false);
            return;
        }

        const url = editing?.id
            ? `/api/admin/${collection}/${editing.id}`
            : `/api/admin/${collection}`;
        const method = editing?.id ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(json?.error || "Save failed");
            }
            closeEditor();
            load();
            setNotice(editing?.id ? "Document updated." : "Document created.");
            setTimeout(() => setNotice(null), 3000);
        } catch (err) {
            setDraftError(
                err instanceof Error ? err.message : "Save failed. Try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (doc: Doc) => {
        if (!doc.id) return;
        if (
            !window.confirm(
                `Delete this ${collection} document? This cannot be undone.`
            )
        ) {
            return;
        }
        try {
            const res = await fetch(`/api/admin/${collection}/${doc.id}`, {
                method: "DELETE",
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(json?.error || "Delete failed");
            }
            load();
            setNotice("Document deleted.");
            setTimeout(() => setNotice(null), 3000);
        } catch (err) {
            setNotice(
                err instanceof Error ? err.message : "Delete failed. Try again."
            );
        }
    };

    // Column discovery: stable field order from the first non-empty doc.
    const sample = docs.find((d) => Object.keys(d).length > 0);
    const columns = sample
        ? Object.keys(sample)
            .filter((k) => !READONLY_FIELDS.has(k))
            .slice(0, 5)
        : [];

    const filtered = docs.filter((d) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return Object.entries(d).some(([k, v]) => {
            if (READONLY_FIELDS.has(k)) return false;
            return prettyValue(v).toLowerCase().includes(q);
        });
    });

    const title =
        schema?.title ?? collection.replace(/([A-Z])/g, " $1");
    const description = schema?.description;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground capitalize">
                        {title}
                    </h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        {docs.length} document{docs.length === 1 ? "" : "s"}
                        {description ? ` · ${description}` : ""}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search…"
                            className="w-48 sm:w-56 bg-background border border-foreground/10 rounded-xl h-10 pl-9 pr-3 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={load}
                        className="w-10 h-10 rounded-xl border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/20 transition-colors"
                        aria-label="Refresh"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                    <Button
                        type="button"
                        onClick={openCreate}
                        className="h-10 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black tracking-wide uppercase"
                    >
                        <Plus className="w-4 h-4 mr-1.5" /> New
                    </Button>
                </div>
            </div>

            {notice && (
                <div className="rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-4 py-3 text-sm font-bold text-brand-text">
                    {notice}
                </div>
            )}

            {/* Table */}
            <div className="rounded-2xl border border-foreground/10 bg-card overflow-hidden">
                {loading ? (
                    <div className="p-10 text-center">
                        <Loader2 className="w-6 h-6 text-foreground/40 animate-spin mx-auto mb-3" />
                        <p className="text-xs font-bold text-foreground/50">
                            Loading…
                        </p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="p-10 text-center">
                        <p className="text-sm font-bold text-foreground/70">
                            {docs.length === 0
                                ? "This collection is empty."
                                : "No documents match your search."}
                        </p>
                        {docs.length === 0 && (
                            <button
                                type="button"
                                onClick={openCreate}
                                className="mt-3 text-xs font-black uppercase tracking-wide text-brand-text hover:underline"
                            >
                                Create the first document
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-foreground/10">
                                    {columns.map((col) => (
                                        <th
                                            key={col}
                                            className="px-5 py-3 text-[10px] font-black uppercase tracking-widest text-foreground/45"
                                        >
                                            {col}
                                        </th>
                                    ))}
                                    <th className="px-5 py-3 text-right text-[10px] font-black uppercase tracking-widest text-foreground/45">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-foreground/5">
                                {filtered.map((doc) => (
                                    <tr
                                        key={String(doc.id ?? "")}
                                        className="hover:bg-foreground/5 transition-colors"
                                    >
                                        {columns.map((col) => (
                                            <td
                                                key={col}
                                                className="px-5 py-3 text-xs font-medium text-foreground/80 max-w-[260px] truncate"
                                                title={prettyValue(doc[col])}
                                            >
                                                {prettyValue(doc[col])}
                                            </td>
                                        ))}
                                        <td className="px-5 py-3">
                                            <div className="flex items-center justify-end gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => openEdit(doc)}
                                                    className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-brand-text hover:border-brand-primary/50 transition-colors"
                                                    aria-label="Edit"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(doc)}
                                                    className="w-8 h-8 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/60 hover:text-red-500 hover:border-red-500/40 transition-colors"
                                                    aria-label="Delete"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Form editor modal */}
            {editorOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={closeEditor}
                    />
                    <div className="relative w-full max-w-2xl bg-card border border-foreground/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10 shrink-0">
                            <div>
                                <h2 className="text-sm font-extrabold text-foreground">
                                    {editing
                                        ? `Edit ${collection} document`
                                        : `New ${collection} document`}
                                </h2>
                                {resolved.meta.length > 0 && (
                                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                        {resolved.meta.map((m) => (
                                            <Badge
                                                key={m.key}
                                                variant="outline"
                                                className="text-[10px] font-bold normal-case"
                                            >
                                                {m.key}: {prettyValue(m.value)}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={closeEditor}
                                className="text-foreground/60 hover:text-foreground shrink-0"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form
                            onSubmit={handleSave}
                            className="flex flex-col min-h-0 flex-1"
                        >
                            <div className="p-5 overflow-y-auto">
                                {schema?.createHint && !editing && (
                                    <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-brand-primary/40 bg-brand-primary/10 px-4 py-3 text-xs font-semibold text-brand-text">
                                        <Info className="w-4 h-4 shrink-0 mt-0.5" />
                                        {schema.createHint}
                                    </div>
                                )}

                                {resolved.fields.length === 0 ? (
                                    <p className="text-sm font-semibold text-foreground/60 text-center py-10">
                                        {schema?.createHint
                                            ? schema.createHint
                                            : "No editable fields found."}
                                    </p>
                                ) : (
                                    <CollectionFormBody
                                        fields={resolved.fields}
                                        value={draft}
                                        onChange={handleDraftChange}
                                    />
                                )}

                                {draftError && (
                                    <p className="text-xs font-semibold text-red-500 mt-4">
                                        {draftError}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-foreground/10 shrink-0">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={closeEditor}
                                    className="h-10 rounded-xl text-xs font-bold"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={saving}
                                    className="h-10 bg-brand-primary hover:bg-brand-hover text-brand-on-primary rounded-xl text-xs font-black tracking-wide uppercase disabled:opacity-60"
                                >
                                    {saving ? (
                                        <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                                    ) : (
                                        <Save className="w-4 h-4 mr-1.5" />
                                    )}
                                    {editing ? "Save changes" : "Create"}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
