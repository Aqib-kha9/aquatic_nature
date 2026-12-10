"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
    Building2,
    Save,
    Loader2,
    RefreshCw,
    AlertCircle,
    CheckCircle2,
    Landmark,
    MapPin,
    Phone,
    Globe,
    Sparkles,
    ShieldCheck,
    Upload,
    Image as ImageIcon,
    Trash2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

/**
 * Site Config — friendly settings form for the single-document `siteConfig`
 * collection. This is a singleton (one company record per site), so unlike the
 * generic collection pages it has NO "New"/duplicate/delete actions: the form
 * loads the one existing document and saves over it. If none exists yet, a
 * single "Create" action seeds the first one.
 */

interface SiteConfigDoc {
    id?: string;
    name?: string;
    tagline?: string;
    legalStatus?: string;
    incorporationDate?: string;
    cin?: string;
    registeredOffice?: string;
    regionalOffice?: string;
    corporateOffice?: string;
    authorisedCapital?: string;
    paidUpCapital?: string;
    email?: string;
    phone?: string;
    website?: string;
    approachFormula?: string;
    industryFocus?: string[] | string;
    emails?: { info?: string };
    phones?: { primary?: string };
    whatsapp?: { primary?: string };
    /** Company logo shown in the navbar, footer and ecosystem sections. */
    logo?: { src?: string; alt?: string };
    /** Google Maps query used by the contact section's map embed. */
    mapQuery?: string;
    [key: string]: unknown;
}

/** Flat, form-friendly draft state (textarea-friendly string fields). */
interface SiteConfigForm {
    name: string;
    tagline: string;
    legalStatus: string;
    incorporationDate: string;
    cin: string;
    registeredOffice: string;
    regionalOffice: string;
    corporateOffice: string;
    authorisedCapital: string;
    paidUpCapital: string;
    email: string;
    phone: string;
    website: string;
    approachFormula: string;
    industryFocus: string;
    whatsapp: string;
    logo: string;
    logoAlt: string;
    mapQuery: string;
}

const EMPTY_FORM: SiteConfigForm = {
    name: "",
    tagline: "",
    legalStatus: "",
    incorporationDate: "",
    cin: "",
    registeredOffice: "",
    regionalOffice: "",
    corporateOffice: "",
    authorisedCapital: "",
    paidUpCapital: "",
    email: "",
    phone: "",
    website: "",
    approachFormula: "",
    industryFocus: "",
    whatsapp: "",
    logo: "",
    logoAlt: "",
    mapQuery: "",
};

/** Pull a nested or legacy field out of the stored document. */
function docString(doc: SiteConfigDoc, keys: string[]): string {
    for (const key of keys) {
        const value = doc[key];
        if (typeof value === "string") return value;
        if (value && typeof value === "object") {
            const nested = value as Record<string, unknown>;
            const v = nested.primary ?? nested.info;
            if (typeof v === "string") return v;
        }
    }
    return "";
}

function docToForm(doc: SiteConfigDoc): SiteConfigForm {
    const focus = Array.isArray(doc.industryFocus)
        ? doc.industryFocus.join(", ")
        : typeof doc.industryFocus === "string"
            ? doc.industryFocus
            : "";
    return {
        ...EMPTY_FORM,
        name: doc.name ?? "",
        tagline: doc.tagline ?? "",
        legalStatus: doc.legalStatus ?? "",
        incorporationDate: doc.incorporationDate ?? "",
        cin: doc.cin ?? "",
        registeredOffice: doc.registeredOffice ?? "",
        regionalOffice: doc.regionalOffice ?? "",
        corporateOffice: doc.corporateOffice ?? "",
        authorisedCapital: doc.authorisedCapital ?? "",
        paidUpCapital: doc.paidUpCapital ?? "",
        email: docString(doc, ["email", "emails"]),
        phone: docString(doc, ["phone", "phones"]),
        website: doc.website ?? "",
        approachFormula: doc.approachFormula ?? "",
        industryFocus: focus,
        whatsapp: docString(doc, ["whatsapp"]),
        logo:
            (doc.logo && typeof doc.logo === "object"
                ? (doc.logo as { src?: string }).src
                : "") ?? "",
        logoAlt:
            (doc.logo && typeof doc.logo === "object"
                ? (doc.logo as { alt?: string }).alt
                : "") ?? "Aquatic Nature Logo",
        mapQuery: doc.mapQuery ?? "",
    };
}

function Field({
    label,
    hint,
    children,
}: {
    label: string;
    hint?: string;
    children: React.ReactNode;
}) {
    return (
        <label className="block">
            <span className="text-[11px] font-black uppercase tracking-wider text-foreground/60">
                {label}
            </span>
            <div className="mt-1.5">{children}</div>
            {hint && (
                <span className="block mt-1 text-[11px] font-medium text-foreground/45">
                    {hint}
                </span>
            )}
        </label>
    );
}

function SectionCard({
    icon,
    title,
    subtitle,
    children,
}: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    children: React.ReactNode;
}) {
    return (
        <div className="rounded-2xl border border-foreground/10 bg-card overflow-hidden">
            <div className="flex items-start gap-3 px-5 py-4 border-b border-foreground/10">
                <div className="w-9 h-9 rounded-xl bg-brand-primary/20 text-brand-text flex items-center justify-center shrink-0">
                    {icon}
                </div>
                <div>
                    <h2 className="text-sm font-extrabold text-foreground">{title}</h2>
                    <p className="text-xs font-medium text-foreground/55 mt-0.5">
                        {subtitle}
                    </p>
                </div>
            </div>
            <div className="p-5">{children}</div>
        </div>
    );
}

export default function SiteConfigPage() {
    const [doc, setDoc] = useState<SiteConfigDoc | null>(null);
    const [draft, setDraft] = useState<SiteConfigForm>(EMPTY_FORM);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [notice, setNotice] = useState<string | null>(null);
    const [noticeType, setNoticeType] = useState<"success" | "error">("success");

    const load = useCallback(() => {
        setLoading(true);
        setError(null);
        fetch("/api/admin/siteConfig")
            .then(async (res) => {
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body?.error || "Failed to load site config");
                }
                return res.json();
            })
            .then((body) => {
                const list = Array.isArray(body.data) ? body.data : [];
                const single = (list[0] as SiteConfigDoc | undefined) ?? null;
                setDoc(single);
                setDraft(single ? docToForm(single) : EMPTY_FORM);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "Failed to load site config");
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    const update = <K extends keyof SiteConfigForm>(key: K, value: SiteConfigForm[K]) => {
        setDraft((d) => ({ ...d, [key]: value }));
    };

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);

    /** Upload a new logo image to Cloudinary and stage the URL in the draft. */
    const handleLogoUpload = async (file: File) => {
        setUploading(true);
        setNotice(null);
        const formData = new FormData();
        formData.set("file", file);
        formData.set("folder", "brand");
        try {
            const res = await fetch("/api/admin/media/upload", {
                method: "POST",
                body: formData,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                throw new Error(json?.error || "Logo upload failed");
            }
            const payload =
                json?.data && typeof json.data === "object"
                    ? (json.data as Record<string, unknown>)
                    : (json as Record<string, unknown>);
            const url = String(payload?.secureUrl ?? payload?.url ?? "");
            if (!url) throw new Error("Upload returned no URL");
            update("logo", url);
            setNotice("Logo uploaded — click Save Changes to apply it.");
            setNoticeType("success");
            setTimeout(() => setNotice(null), 4000);
        } catch (err) {
            setNotice(
                err instanceof Error ? err.message : "Logo upload failed. Try again."
            );
            setNoticeType("error");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) void handleLogoUpload(file);
    };

    const removeLogo = () => {
        update("logo", "");
        update("logoAlt", "Aquatic Nature Logo");
    };

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSaving(true);
        setNotice(null);

        // Normalize the industry list into an array for storage.
        const industryFocus = draft.industryFocus
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);

        const payload: Record<string, unknown> = {
            name: draft.name,
            tagline: draft.tagline,
            legalStatus: draft.legalStatus,
            incorporationDate: draft.incorporationDate,
            cin: draft.cin,
            registeredOffice: draft.registeredOffice,
            regionalOffice: draft.regionalOffice,
            corporateOffice: draft.corporateOffice,
            authorisedCapital: draft.authorisedCapital,
            paidUpCapital: draft.paidUpCapital,
            email: draft.email,
            phone: draft.phone,
            website: draft.website,
            approachFormula: draft.approachFormula,
            industryFocus,
            emails: { info: draft.email },
            phones: { primary: draft.phone },
            whatsapp: { primary: draft.whatsapp },
            mapQuery: draft.mapQuery,
            logo: {
                src: draft.logo,
                alt: draft.logoAlt || "Aquatic Nature Logo",
            },
        };

        const url = doc?.id
            ? `/api/admin/siteConfig/${doc.id}`
            : "/api/admin/siteConfig";
        const method = doc?.id ? "PUT" : "POST";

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
            setNotice(
                doc?.id
                    ? "Site configuration saved successfully."
                    : "Site configuration created."
            );
            setNoticeType("success");
            setTimeout(() => setNotice(null), 4000);
            load();
        } catch (err) {
            setNotice(err instanceof Error ? err.message : "Save failed. Try again.");
            setNoticeType("error");
        } finally {
            setSaving(false);
        }
    };

    const focusText = draft.industryFocus;

    return (
        <div className="space-y-6 max-w-4xl">
            {/* Heading */}
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-black text-foreground">Site Configuration</h1>
                    <p className="text-sm text-foreground/60 font-medium mt-1">
                        Company identity, contact details and office addresses shown across the site.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={load}
                    disabled={loading}
                    className="inline-flex items-center gap-2 text-xs font-black tracking-wide uppercase text-brand-text hover:underline disabled:opacity-50"
                >
                    <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                    Refresh
                </button>
            </div>

            {/* Notices */}
            {notice && (
                <div
                    className={[
                        "flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-bold",
                        noticeType === "success"
                            ? "border-brand-primary/40 bg-brand-primary/10 text-brand-text"
                            : "border-red-400/40 bg-red-50 text-red-600",
                    ].join(" ")}
                >
                    {noticeType === "success" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                    ) : (
                        <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    {notice}
                </div>
            )}

            {loading ? (
                <div className="rounded-2xl border border-foreground/10 bg-card p-14 text-center">
                    <Loader2 className="w-6 h-6 text-foreground/40 animate-spin mx-auto mb-3" />
                    <p className="text-xs font-bold text-foreground/50">Loading site configuration…</p>
                </div>
            ) : error && !doc ? (
                <div className="rounded-2xl border border-red-400/30 bg-red-50 p-8 text-center">
                    <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
                    <p className="text-sm font-bold text-red-600">{error}</p>
                    <button
                        type="button"
                        onClick={load}
                        className="mt-3 text-xs font-black uppercase tracking-wide text-red-600 hover:underline"
                    >
                        Try again
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSave} className="space-y-6">
                    {/* Company identity */}
                    <SectionCard
                        icon={<Building2 className="w-5 h-5" />}
                        title="Company Identity"
                        subtitle="Registered name, tagline and legal identifiers."
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Field label="Company Name">
                                    <Input
                                        value={draft.name ?? ""}
                                        onChange={(e) => update("name", e.target.value)}
                                        placeholder="e.g. AQUATIC NATURE PRIVATE LIMITED"
                                    />
                                </Field>
                            </div>
                            <div className="md:col-span-2">
                                <Field label="Tagline">
                                    <Input
                                        value={draft.tagline ?? ""}
                                        onChange={(e) => update("tagline", e.target.value)}
                                        placeholder="e.g. Sustaining Nature, Empowering Tomorrow"
                                    />
                                </Field>
                            </div>
                            <div className="md:col-span-2">
                                <Field label="Legal Status">
                                    <Input
                                        value={draft.legalStatus ?? ""}
                                        onChange={(e) => update("legalStatus", e.target.value)}
                                        placeholder="e.g. Private Limited Company (Companies Act, 2013)"
                                    />
                                </Field>
                            </div>
                            <Field label="Incorporation Date">
                                <Input
                                    value={draft.incorporationDate ?? ""}
                                    onChange={(e) => update("incorporationDate", e.target.value)}
                                    placeholder="e.g. 28 March 2023"
                                />
                            </Field>
                            <Field label="CIN">
                                <Input
                                    value={draft.cin ?? ""}
                                    onChange={(e) => update("cin", e.target.value)}
                                    placeholder="e.g. U32909MP2023PTC065024"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* Logo & Branding */}
                    <SectionCard
                        icon={<ImageIcon className="w-5 h-5" />}
                        title="Logo & Branding"
                        subtitle="Company logo shown in the navbar, footer and ecosystem sections."
                    >
                        <div className="grid grid-cols-1 gap-4">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                                <div className="w-28 h-14 rounded-xl border border-foreground/15 bg-foreground/5 flex items-center justify-center overflow-hidden shrink-0">
                                    {draft.logo ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={draft.logo}
                                            alt={draft.logoAlt || "Logo preview"}
                                            className="w-full h-full object-contain"
                                        />
                                    ) : (
                                        <ImageIcon className="w-6 h-6 text-foreground/30" />
                                    )}
                                </div>
                                <div className="space-y-2.5 w-full">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={uploading}
                                            className="h-9 text-xs font-black tracking-wide"
                                        >
                                            {uploading ? (
                                                <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                                            ) : (
                                                <Upload className="w-4 h-4 mr-1.5" />
                                            )}
                                            {uploading ? "Uploading…" : "Upload Logo"}
                                        </Button>
                                        {draft.logo && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                onClick={removeLogo}
                                                className="h-9 text-xs font-black tracking-wide text-red-600 hover:text-red-700"
                                            >
                                                <Trash2 className="w-4 h-4 mr-1.5" />
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                    <p className="text-[11px] font-medium text-foreground/45">
                                        PNG or SVG with transparent background works best. The logo is
                                        uploaded to Cloudinary and applied across the site after saving.
                                    </p>
                                </div>
                            </div>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleLogoFile}
                            />
                            <Field label="Logo Alt Text" hint="Described to screen readers and shown if the image fails to load.">
                                <Input
                                    value={draft.logoAlt ?? ""}
                                    onChange={(e) => update("logoAlt", e.target.value)}
                                    placeholder="e.g. Aquatic Nature Logo"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* Offices */}
                    <SectionCard
                        icon={<MapPin className="w-5 h-5" />}
                        title="Office Addresses"
                        subtitle="Registered, regional and corporate offices shown on the site."
                    >
                        <div className="grid grid-cols-1 gap-4">
                            <Field label="Registered Office">
                                <Textarea
                                    rows={2}
                                    value={draft.registeredOffice ?? ""}
                                    onChange={(e) => update("registeredOffice", e.target.value)}
                                    placeholder="Full registered office address"
                                />
                            </Field>
                            <Field label="Regional Office">
                                <Textarea
                                    rows={2}
                                    value={draft.regionalOffice ?? ""}
                                    onChange={(e) => update("regionalOffice", e.target.value)}
                                    placeholder="Full regional office address"
                                />
                            </Field>
                            <Field label="Corporate Office">
                                <Textarea
                                    rows={2}
                                    value={draft.corporateOffice ?? ""}
                                    onChange={(e) => update("corporateOffice", e.target.value)}
                                    placeholder="Full corporate office address"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* Capital */}
                    <SectionCard
                        icon={<Landmark className="w-5 h-5" />}
                        title="Capital Details"
                        subtitle="Authorised and paid-up capital as per the company record."
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field label="Authorised Capital">
                                <Input
                                    value={draft.authorisedCapital ?? ""}
                                    onChange={(e) => update("authorisedCapital", e.target.value)}
                                    placeholder="e.g. ₹15 Lakh"
                                />
                            </Field>
                            <Field label="Paid-up Capital">
                                <Input
                                    value={draft.paidUpCapital ?? ""}
                                    onChange={(e) => update("paidUpCapital", e.target.value)}
                                    placeholder="e.g. ₹50,000"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* Contact */}
                    <SectionCard
                        icon={<Phone className="w-5 h-5" />}
                        title="Contact Details"
                        subtitle="Email, phone and WhatsApp number used by visitors to reach you."
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field label="Email Address">
                                <Input
                                    type="email"
                                    value={draft.email ?? ""}
                                    onChange={(e) => update("email", e.target.value)}
                                    placeholder="e.g. info@aquaticnature.in"
                                />
                            </Field>
                            <Field label="Phone Number">
                                <Input
                                    value={draft.phone ?? ""}
                                    onChange={(e) => update("phone", e.target.value)}
                                    placeholder="e.g. +91 755-4322241"
                                />
                            </Field>
                            <Field label="WhatsApp Number (digits only)" hint="Used to build the WhatsApp chat link.">
                                <Input
                                    value={draft.whatsapp ?? ""}
                                    onChange={(e) => update("whatsapp", e.target.value)}
                                    placeholder="e.g. 9175544821984"
                                />
                            </Field>
                            <Field label="Website URL">
                                <Input
                                    type="url"
                                    value={draft.website ?? ""}
                                    onChange={(e) => update("website", e.target.value)}
                                    placeholder="e.g. https://aquaticnature.in"
                                />
                            </Field>
                            <Field label="Google Maps Location" hint="Used for the map embed and 'Get Directions' link in the Contact section. Falls back to the Regional Office address if left empty.">
                                <Input
                                    value={draft.mapQuery ?? ""}
                                    onChange={(e) => update("mapQuery", e.target.value)}
                                    placeholder="e.g. Aquatic Nature Private Limited, Lucknow"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* About / approach */}
                    <SectionCard
                        icon={<Globe className="w-5 h-5" />}
                        title="About & Approach"
                        subtitle="The company's approach formula and industries it focuses on."
                    >
                        <div className="grid grid-cols-1 gap-4">
                            <Field label="Approach Formula">
                                <Textarea
                                    rows={2}
                                    value={draft.approachFormula ?? ""}
                                    onChange={(e) => update("approachFormula", e.target.value)}
                                    placeholder="e.g. Products + Professional Services + Technology + Partnerships = Sustainable Business Growth"
                                />
                            </Field>
                            <Field label="Industry Focus" hint="Separate multiple industries with commas.">
                                <Textarea
                                    rows={3}
                                    value={focusText}
                                    onChange={(e) => update("industryFocus", e.target.value)}
                                    placeholder="e.g. Agriculture, Aquaculture, Fisheries"
                                />
                            </Field>
                        </div>
                    </SectionCard>

                    {/* Save bar */}
                    <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-foreground/10 bg-card/95 backdrop-blur px-5 py-4 shadow-lg">
                        <div className="flex items-center gap-2 text-xs font-bold text-foreground/60">
                            <ShieldCheck className="w-4 h-4 text-brand-text" />
                            {doc
                                ? "Changes are saved over the existing configuration."
                                : "No configuration exists yet — this will create the first one."}
                        </div>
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
                            {doc ? "Save Changes" : "Create Configuration"}
                        </Button>
                    </div>
                </form>
            )}

            {/* Decorative section footer */}
            <div className="flex items-center gap-2 text-[11px] font-bold text-foreground/35">
                <Sparkles className="w-3.5 h-3.5" />
                Site config is a single record — edits here update the whole website instantly.
            </div>
        </div>
    );
}
