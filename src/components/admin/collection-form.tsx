"use client";

import * as React from "react";
import {
    Image as ImageIcon,
    Loader2,
    Plus,
    Trash2,
    Upload,
    X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { FieldDef } from "@/lib/admin/formSchemas";
import { cn } from "@/lib/utils";

function isRecord(v: unknown): v is Record<string, unknown> {
    return !!v && typeof v === "object" && !Array.isArray(v);
}

function toStr(v: unknown): string {
    return typeof v === "string" ? v : "";
}

/* ------------------------------------------------------------------ */
/* Image field — Cloudinary upload with URL fallback                    */
/* ------------------------------------------------------------------ */

function ImagePicker({
    label,
    value,
    onChange,
}: {
    label: string;
    value: unknown;
    onChange: (v: string) => void;
}) {
    const [uploading, setUploading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const url = toStr(value);

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        setError(null);
        const fd = new FormData();
        fd.set("file", file);
        fd.set("folder", "uploads");
        try {
            const res = await fetch("/api/admin/media/upload", {
                method: "POST",
                body: fd,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(json?.error || "Image upload failed");
            const payload =
                json?.data && typeof json.data === "object"
                    ? (json.data as Record<string, unknown>)
                    : (json as Record<string, unknown>);
            const next = String(payload?.secureUrl ?? payload?.url ?? "");
            if (!next) throw new Error("Upload returned no URL");
            onChange(next);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Image upload failed. Try again."
            );
        } finally {
            setUploading(false);
            if (inputRef.current) inputRef.current.value = "";
        }
    };

    return (
        <div className="space-y-2">
            {url ? (
                <div className="relative overflow-hidden rounded-xl border border-foreground/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={url}
                        alt={label}
                        className="w-full max-h-44 object-cover"
                    />
                    <button
                        type="button"
                        onClick={() => onChange("")}
                        className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                        aria-label="Remove image"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                </div>
            ) : (
                <div className="flex items-center justify-center h-28 rounded-xl border border-dashed border-foreground/20 bg-background/40 text-foreground/40">
                    <ImageIcon className="w-5 h-5" />
                </div>
            )}
            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => inputRef.current?.click()}
                    disabled={uploading}
                >
                    {uploading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                        <Upload className="w-3.5 h-3.5" />
                    )}
                    {uploading ? "Uploading…" : url ? "Replace image" : "Upload image"}
                </Button>
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handleFile(e)}
                />
            </div>
            <Input
                value={url}
                onChange={(e) => onChange(e.target.value)}
                placeholder="…or paste an image URL"
                className="bg-background/60 text-xs"
            />
            {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Field shell — label + hint + control                                 */
/* ------------------------------------------------------------------ */

function FieldShell({
    field,
    inline,
    children,
}: {
    field: FieldDef;
    inline?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            className={
                inline
                    ? "flex items-center justify-between gap-3 rounded-xl border border-foreground/10 px-4 py-3"
                    : "space-y-1.5"
            }
        >
            <div className={inline ? "" : "space-y-1"}>
                <label className="block text-xs font-bold text-foreground/80">
                    {field.label}
                </label>
                {field.hint && (
                    <p className="text-[11px] text-foreground/50 leading-snug">
                        {field.hint}
                    </p>
                )}
            </div>
            {children}
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* String list editor                                                   */
/* ------------------------------------------------------------------ */

function StringListEditor({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: unknown;
    onChange: (v: unknown) => void;
}) {
    const items = (Array.isArray(value) ? value : []).map((s) => String(s));
    return (
        <div className="space-y-1.5">
            <div className="space-y-1">
                <label className="block text-xs font-bold text-foreground/80">
                    {field.label}
                </label>
                {field.hint && (
                    <p className="text-[11px] text-foreground/50 leading-snug">
                        {field.hint}
                    </p>
                )}
            </div>
            <div className="space-y-1.5">
                {items.map((s, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                        <Input
                            value={s}
                            onChange={(e) => {
                                const next = items.slice();
                                next[i] = e.target.value;
                                onChange(next);
                            }}
                            className="bg-background/60 text-xs"
                        />
                        <button
                            type="button"
                            onClick={() => onChange(items.filter((_, j) => j !== i))}
                            className="w-7 h-8 shrink-0 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-red-500 transition-colors"
                            aria-label="Remove item"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                ))}
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onChange([...items, ""])}
                    className="text-xs"
                >
                    <Plus className="w-3.5 h-3.5" /> Add item
                </Button>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Nested object group (sub-card)                                       */
/* ------------------------------------------------------------------ */

function ObjectGroup({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: unknown;
    onChange: (v: unknown) => void;
}) {
    const obj = isRecord(value) ? value : {};
    return (
        <div className="rounded-xl border border-foreground/10 p-4 space-y-3 bg-background/40">
            <div className="space-y-0.5">
                <p className="text-xs font-black uppercase tracking-wide text-foreground/60">
                    {field.label}
                </p>
                {field.hint && (
                    <p className="text-[11px] text-foreground/50">{field.hint}</p>
                )}
            </div>
            <div className="space-y-3">
                {(field.fields ?? []).map((sub) => (
                    <FieldControl
                        key={sub.key}
                        field={sub}
                        value={obj[sub.key]}
                        onChange={(v) => onChange({ ...obj, [sub.key]: v })}
                    />
                ))}
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Repeatable object groupList editor                                   */
/* ------------------------------------------------------------------ */

function ObjectListEditor({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: unknown;
    onChange: (v: unknown) => void;
}) {
    const items = Array.isArray(value) ? value.filter(isRecord) : [];
    const subfields = field.fields ?? [];
    const itemName = field.itemLabel ?? field.label;

    const addItem = () => {
        const base: Record<string, unknown> = { ...(field.emptyItem ?? {}) };
        onChange([...items, base]);
    };

    return (
        <div className="space-y-2">
            <div className="space-y-1">
                <label className="block text-xs font-bold text-foreground/80">
                    {field.label}
                </label>
                {field.hint && (
                    <p className="text-[11px] text-foreground/50 leading-snug">
                        {field.hint}
                    </p>
                )}
            </div>
            <div className="space-y-2">
                {items.map((item, i) => (
                    <div
                        key={i}
                        className="rounded-xl border border-foreground/10 p-4 space-y-3 bg-background/40"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-black uppercase tracking-wide text-foreground/60 truncate">
                                {itemName} {i + 1}
                            </p>
                            <button
                                type="button"
                                onClick={() =>
                                    onChange(items.filter((_, j) => j !== i))
                                }
                                className="w-7 h-7 shrink-0 rounded-lg border border-foreground/10 flex items-center justify-center text-foreground/50 hover:text-red-500 transition-colors"
                                aria-label={`Remove ${itemName}`}
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {subfields.map((sub) => (
                                <FieldControl
                                    key={sub.key}
                                    field={sub}
                                    value={item[sub.key]}
                                    onChange={(v) => {
                                        const next = items.slice();
                                        next[i] = { ...item, [sub.key]: v };
                                        onChange(next);
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                ))}
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addItem}
                    className="text-xs"
                >
                    <Plus className="w-3.5 h-3.5" /> Add {itemName}
                </Button>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Field control — recursive switch on FieldType                        */
/* ------------------------------------------------------------------ */

function FieldControl({
    field,
    value,
    onChange,
}: {
    field: FieldDef;
    value: unknown;
    onChange: (v: unknown) => void;
}) {
    switch (field.type) {
        case "textarea":
            return (
                <FieldShell field={field}>
                    <Textarea
                        value={toStr(value)}
                        rows={field.rows ?? 3}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={field.placeholder}
                        className="bg-background/60 text-xs"
                    />
                </FieldShell>
            );
        case "number":
            return (
                <FieldShell field={field}>
                    <Input
                        type="number"
                        value={toStr(value)}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={field.placeholder}
                        className="bg-background/60 text-xs"
                    />
                </FieldShell>
            );
        case "select":
            return (
                <FieldShell field={field}>
                    <select
                        value={toStr(value)}
                        onChange={(e) => onChange(e.target.value)}
                        className="h-9 w-full rounded-lg border border-input bg-background px-2.5 text-xs font-medium focus:outline-none focus:border-brand-primary transition-colors"
                    >
                        <option value="">—</option>
                        {(field.options ?? []).map((o) => (
                            <option key={o.value} value={o.value}>
                                {o.label}
                            </option>
                        ))}
                    </select>
                </FieldShell>
            );
        case "toggle": {
            const on = Boolean(value);
            return (
                <FieldShell field={field} inline>
                    <button
                        type="button"
                        role="switch"
                        aria-checked={on}
                        onClick={() => onChange(!on)}
                        className={cn(
                            "relative h-6 w-11 shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                            on ? "bg-brand-primary" : "bg-foreground/20"
                        )}
                    >
                        <span
                            className={cn(
                                "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                                on && "translate-x-5"
                            )}
                        />
                    </button>
                </FieldShell>
            );
        }
        case "image":
            return (
                <FieldShell field={field}>
                    <ImagePicker
                        label={field.label}
                        value={value}
                        onChange={(v) => onChange(v)}
                    />
                </FieldShell>
            );
        case "list":
            return <StringListEditor field={field} value={value} onChange={onChange} />;
        case "group":
            return <ObjectGroup field={field} value={value} onChange={onChange} />;
        case "groupList":
            return (
                <ObjectListEditor field={field} value={value} onChange={onChange} />
            );
        default:
            return (
                <FieldShell field={field}>
                    <Input
                        value={toStr(value)}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={field.placeholder}
                        className="bg-background/60 text-xs"
                    />
                </FieldShell>
            );
    }
}

/* ------------------------------------------------------------------ */
/* Top-level body — renders every resolved field                         */
/* ------------------------------------------------------------------ */

export function CollectionFormBody({
    fields,
    value,
    onChange,
}: {
    fields: FieldDef[];
    value: Record<string, unknown>;
    onChange: (next: Record<string, unknown>) => void;
}) {
    return (
        <div className="space-y-4">
            {fields.map((field) => (
                <FieldControl
                    key={field.key}
                    field={field}
                    value={value[field.key]}
                    onChange={(v) => onChange({ ...value, [field.key]: v })}
                />
            ))}
        </div>
    );
}
