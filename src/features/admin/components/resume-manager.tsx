"use client";

import { useRouter } from "next/navigation";
import { type ChangeEvent, type DragEvent, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, Download, Eye, FileText, Plus, Save, Trash2, Upload, X } from "lucide-react";
import type { CmsProjectRecord, CmsResumeVersion, ResumeAchievement, ResumeEducation, ResumeExperience, ResumeProfessionalData, ResumeSkillGroup } from "@/lib/cms/types";
import { useStudioToast } from "./studio-toast";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
type ApiResult<T> = { success: true; data: T } | { success: false; error?: { message?: string } };

function readResult<T>(value: unknown): ApiResult<T> | null {
  if (typeof value !== "object" || value === null || !("success" in value)) return null;
  return value as ApiResult<T>;
}

function fileSize(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function shortDate(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "—" : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
}

function newItem<T extends { id: string }>(defaults: Omit<T, "id">): T {
  return { id: crypto.randomUUID(), ...defaults } as T;
}

function Field({ label, value, onChange, multiline = false, placeholder }: Readonly<{
  label: string; value: string; onChange: (value: string) => void; multiline?: boolean; placeholder?: string;
}>) {
  const classes = "mt-1.5 w-full rounded-md border border-[#D8DCD5] bg-white px-3 py-2.5 text-sm text-[#171A17] outline-none placeholder:text-[#777B74] focus:border-[#53695B] focus:ring-2 focus:ring-[#53695B]/15";
  return <label className="block text-sm font-medium text-[#313630]">{label}{multiline ? <textarea className={`${classes} min-h-24 resize-y`} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} value={value} /> : <input className={classes} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} value={value} />}</label>;
}

function EntryFrame({ title, visible, onVisible, onRemove, onMove, children }: Readonly<{
  title: string; visible: boolean; onVisible: () => void; onRemove: () => void; onMove: (direction: -1 | 1) => void; children: React.ReactNode;
}>) {
  return <fieldset className="space-y-4 border-t border-[#E5E7E2] pt-4"><legend className="sr-only">{title}</legend><div className="flex flex-wrap items-center justify-between gap-3"><span className="text-sm font-semibold text-[#222820]">{title}</span><div className="flex items-center gap-1"><button aria-label="Move earlier" className="rounded p-2 text-[#4F564F] hover:bg-[#F2F3EF]" onClick={() => onMove(-1)} type="button"><ArrowUp className="h-4 w-4" /></button><button aria-label="Move later" className="rounded p-2 text-[#4F564F] hover:bg-[#F2F3EF]" onClick={() => onMove(1)} type="button"><ArrowDown className="h-4 w-4" /></button><button aria-pressed={!visible} className="rounded px-2 py-1.5 text-xs text-[#4F564F] hover:bg-[#F2F3EF]" onClick={onVisible} type="button">{visible ? "Visible" : "Hidden"}</button><button aria-label={`Remove ${title}`} className="rounded p-2 text-red-700 hover:bg-red-50" onClick={onRemove} type="button"><Trash2 className="h-4 w-4" /></button></div></div>{children}</fieldset>;
}

export function ResumeManager({
  initialProfessionalData,
  initialVersions,
  projects,
}: Readonly<{
  initialProfessionalData: ResumeProfessionalData;
  initialVersions: readonly CmsResumeVersion[];
  projects: readonly CmsProjectRecord[];
}>) {
  const router = useRouter();
  const { notify } = useStudioToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const [professional, setProfessional] = useState<ResumeProfessionalData>(initialProfessionalData);
  const [versions, setVersions] = useState<CmsResumeVersion[]>([...initialVersions]);
  const [documentTitle, setDocumentTitle] = useState(versions.find((item) => item.status === "published")?.title ?? "Saksham Shakya — Résumé");
  const [progress, setProgress] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const active = versions.find((item) => item.status === "published") ?? null;

  const patchList = <K extends "education" | "experience" | "skillGroups" | "achievements" | "links">(
    key: K,
    index: number,
    patch: Partial<ResumeProfessionalData[K][number]>,
  ) => {
    setProfessional((current) => ({
      ...current,
      [key]: current[key].map((entry, entryIndex) => entryIndex === index ? { ...entry, ...patch } : entry),
    }));
  };

  const moveItem = (key: keyof Pick<ResumeProfessionalData, "education" | "experience" | "skillGroups" | "achievements" | "links">, index: number, direction: -1 | 1) => {
    setProfessional((current) => {
      const items = [...current[key]];
      const destination = index + direction;
      if (destination < 0 || destination >= items.length) return current;
      [items[index], items[destination]] = [items[destination]!, items[index]!];
      return { ...current, [key]: items };
    });
  };

  const saveProfile = async () => {
    setBusy(true);
    try {
      const response = await fetch("/api/admin/resume", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(professional),
      });
      const result = readResult<{ professionalData: ResumeProfessionalData }>(await response.json().catch(() => null));
      if (!response.ok || !result?.success) throw new Error(result && !result.success ? result.error?.message : undefined);
      setProfessional(result.data.professionalData);
      notify({ title: "Professional profile saved", variant: "success" });
      router.refresh();
    } catch (error) {
      notify({ title: "Save failed", description: error instanceof Error ? error.message : "Try again shortly.", variant: "error" });
    } finally {
      setBusy(false);
    }
  };

  const uploadFile = async (file: File) => {
    if (busy) return;
    if (!file.name.toLowerCase().endsWith(".pdf") || file.size <= 0 || file.size > MAX_FILE_SIZE) {
      notify({ title: "Choose a PDF under 10 MB", description: "The file type and size must meet the résumé upload limits.", variant: "error" });
      return;
    }
    const signature = new Uint8Array(await file.slice(0, 5).arrayBuffer());
    if (signature[0] !== 0x25 || signature[1] !== 0x50 || signature[2] !== 0x44 || signature[3] !== 0x46 || signature[4] !== 0x2d) {
      notify({ title: "This file is not a valid PDF", variant: "error" });
      return;
    }
    setBusy(true);
    setProgress(0);
    const key = `resume/${crypto.randomUUID()}.pdf`;
    try {
      const signedResponse = await fetch("/api/admin/storage/presign-upload", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, contentType: "application/pdf" }),
      });
      const signed = readResult<{ url: string }>(await signedResponse.json().catch(() => null));
      if (!signedResponse.ok || !signed?.success) throw new Error(signed && !signed.success ? signed.error?.message : "Could not prepare secure upload.");

      // The signed PUT is stored only in memory and never persisted as a permanent file URL.
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhrRef.current = xhr;
        xhr.open("PUT", signed.data.url);
        xhr.setRequestHeader("Content-Type", "application/pdf");
        xhr.upload.onprogress = (event) => { if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 75)); };
        xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error("Storage upload failed. Please retry."));
        xhr.onerror = () => reject(new Error("Network error while uploading the PDF."));
        xhr.onabort = () => reject(new Error("Upload cancelled."));
        xhr.send(file);
      });

      setProgress(82);
      const commitResponse = await fetch("/api/admin/media/commit", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, filename: file.name, contentType: "application/pdf" }),
      });
      const committed = readResult<{ item: { key: string } }>(await commitResponse.json().catch(() => null));
      if (!commitResponse.ok || !committed?.success) throw new Error(committed && !committed.success ? committed.error?.message : "The server could not verify the uploaded PDF.");

      setProgress(94);
      const draftResponse = await fetch("/api/admin/resume/versions", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mediaKey: committed.data.item.key, title: documentTitle }),
      });
      const draft = readResult<{ version: CmsResumeVersion }>(await draftResponse.json().catch(() => null));
      if (!draftResponse.ok || !draft?.success) throw new Error(draft && !draft.success ? draft.error?.message : "PDF verified, but the draft could not be created.");
      setVersions((current) => [draft.data.version, ...current]);
      setProgress(100);
      notify({ title: "Résumé uploaded as a draft", description: "Preview it and publish when you are ready.", variant: "success" });
      router.refresh();
    } catch (error) {
      notify({ title: "Upload did not complete", description: error instanceof Error ? error.message : "Please retry the upload.", variant: "error" });
    } finally {
      xhrRef.current = null;
      window.setTimeout(() => setProgress(null), 1200);
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) void uploadFile(file);
  };
  const dropFile = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragOver(false);
    const file = event.dataTransfer.files[0];
    if (file) void uploadFile(file);
  };

  const publish = async (version: CmsResumeVersion) => {
    if (!window.confirm(`Publish “${version.title}”? This PDF will be publicly downloadable from your website.`)) return;
    setBusy(true);
    try {
      const response = await fetch("/api/admin/resume/publish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: version.id }) });
      const result = readResult<{ version: CmsResumeVersion }>(await response.json().catch(() => null));
      if (!response.ok || !result?.success) throw new Error(result && !result.success ? result.error?.message : undefined);
      setVersions((current) => current.map((item) => item.id === version.id ? result.data.version : item.status === "published" ? { ...item, status: "archived" as const } : item));
      notify({ title: "Résumé published", description: "The public page and stable download now resolve to this version.", variant: "success" });
      router.refresh();
    } catch (error) {
      notify({ title: "Could not publish résumé", description: error instanceof Error ? error.message : "Try again shortly.", variant: "error" });
    } finally {
      setBusy(false);
    }
  };

  const removeVersion = async (version: CmsResumeVersion) => {
    if (version.status === "published" || !window.confirm(`Permanently delete version ${version.version} and its stored PDF?`)) return;
    setBusy(true);
    try {
      const response = await fetch("/api/admin/resume/versions", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: version.id }) });
      const result = readResult<{ deleted: boolean }>(await response.json().catch(() => null));
      if (!response.ok || !result?.success) throw new Error(result && !result.success ? result.error?.message : undefined);
      setVersions((current) => current.filter((item) => item.id !== version.id));
      notify({ title: "Résumé version deleted", variant: "success" });
    } catch (error) {
      notify({ title: "Delete failed", description: error instanceof Error ? error.message : "Try again shortly.", variant: "error" });
    } finally {
      setBusy(false);
    }
  };

  const entryActions = (key: "education" | "experience" | "skillGroups" | "achievements" | "links", index: number, value: { id: string; visible: boolean }) => ({
    visible: value.visible,
    onVisible: () => patchList(key, index, { visible: !value.visible }),
    onRemove: () => { if (window.confirm("Remove this entry from the professional profile?")) setProfessional((current) => ({ ...current, [key]: current[key].filter((_, i) => i !== index) })); },
    onMove: (direction: -1 | 1) => moveItem(key, index, direction),
  });

  const sectionTitle = (title: string, key: "education" | "experience" | "skillGroups" | "achievements" | "links", add: () => void, label: string) => <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-semibold text-[#20251F]">{title}</h2><button className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#D8DCD5] bg-white px-3 text-sm font-medium text-[#30382F] hover:bg-[#F4F5F2]" onClick={add} type="button"><Plus className="h-4 w-4" />{label}</button><span className="sr-only">{professional[key].length} entries</span></div>;

  return <div className="mx-auto max-w-5xl space-y-8 pb-12">
    <header className="flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-2xl font-semibold tracking-tight text-[#171A17]">Résumé</h1><p className="mt-1 max-w-2xl text-sm leading-6 text-[#545954]">Manage your professional profile and publish the current PDF without a code change or deployment.</p></div><a className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#D8DCD5] bg-white px-3.5 text-sm font-medium text-[#30382F] hover:bg-[#F4F5F2]" href="/resume" target="_blank" rel="noreferrer"><Eye className="h-4 w-4" />Public preview</a></header>

    <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)]">
      <div className="space-y-4 rounded-lg border border-[#DDE1DA] bg-white p-5 sm:p-6">
        <div className="flex items-start gap-3"><div className="rounded-md bg-[#F1F3EF] p-2.5 text-[#3D5547]"><FileText className="h-5 w-5" /></div><div><h2 className="font-semibold text-[#20251F]">Current published résumé</h2><p className="mt-1 text-sm text-[#5B625A]">{active ? `Version ${active.version} · ${fileSize(active.sizeBytes)}` : "No résumé has been published yet."}</p></div></div>
        {active ? <><p className="break-words text-sm text-[#353B34]">{active.title} <span className="text-[#686E67]">· Updated {shortDate(active.publishedAt)}</span></p><div className="flex flex-wrap gap-2"><a className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-3.5 text-sm font-medium text-white hover:bg-[#1B2921]" href={`/api/admin/resume/preview?id=${encodeURIComponent(active.id)}`} target="_blank" rel="noreferrer"><Eye className="h-4 w-4" />Preview PDF</a><a className="inline-flex min-h-10 items-center gap-2 rounded-md border border-[#D8DCD5] px-3.5 text-sm font-medium text-[#30382F] hover:bg-[#F4F5F2]" href={`/api/admin/resume/preview?id=${encodeURIComponent(active.id)}&download=1`}><Download className="h-4 w-4" />Download</a></div></> : <p className="text-sm leading-6 text-[#5B625A]">Upload a PDF below, preview the draft, then confirm publication to make it public.</p>}
      </div>
      <div className="space-y-3 rounded-lg border border-[#DDE1DA] bg-white p-5 sm:p-6">
        <h2 className="font-semibold text-[#20251F]">Upload a new version</h2>
        <Field label="Document title" value={documentTitle} onChange={setDocumentTitle} />
        <div aria-label="Upload résumé PDF" className={`rounded-md border border-dashed p-5 text-center transition-colors ${dragOver ? "border-[#53695B] bg-[#F3F6F2]" : "border-[#BFC6BD] bg-[#FAFBF9]"}`} onDragEnter={(event) => { event.preventDefault(); setDragOver(true); }} onDragOver={(event) => event.preventDefault()} onDragLeave={() => setDragOver(false)} onDrop={dropFile}>
          <Upload aria-hidden="true" className="mx-auto h-5 w-5 text-[#53695B]" /><p className="mt-2 text-sm font-medium text-[#30382F]">Drop a PDF here or browse</p><p className="mt-1 text-xs text-[#626960]">PDF only · 10 MB maximum · stored privately until published</p>
          <input accept="application/pdf,.pdf" className="sr-only" onChange={selectFile} ref={inputRef} type="file" />
          <button className="mt-3 min-h-9 rounded-md border border-[#D8DCD5] bg-white px-3 text-sm font-medium text-[#30382F] hover:bg-[#F4F5F2] disabled:opacity-60" disabled={busy} onClick={() => inputRef.current?.click()} type="button">Browse files</button>
        </div>
        {progress !== null ? <div className="space-y-2"><div className="h-2 overflow-hidden rounded-full bg-[#E7EAE5]"><div className="h-full bg-[#53695B] transition-[width]" style={{ width: `${progress}%` }} /></div><div className="flex justify-between text-xs text-[#5B625A]"><span>{progress === 100 ? "Draft created" : "Uploading and verifying PDF"}</span><span>{progress}%</span></div>{progress < 100 ? <button className="text-xs text-red-700 underline underline-offset-2" onClick={() => xhrRef.current?.abort()} type="button">Cancel upload</button> : null}</div> : null}
      </div>
    </section>

    <section className="rounded-lg border border-[#DDE1DA] bg-white p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-semibold text-[#20251F]">Professional profile</h2><p className="mt-1 text-sm text-[#5B625A]">Your name, headline, summary and contact email are shared with Profile &amp; Bio.</p></div><a className="text-sm font-medium text-[#354B3D] underline underline-offset-4" href="/admin/profile">Edit shared profile</a></div>
      <div className="mt-7 space-y-8">
        <section className="space-y-4">{sectionTitle("Education", "education", () => setProfessional((current) => ({ ...current, education: [...current.education, newItem<ResumeEducation>({ institution: "", qualification: "", field: "", startDate: "", endDate: "", detail: "", visible: true })] })), "Add education")}{professional.education.map((item, index) => <EntryFrame key={item.id} title={`Education ${index + 1}`} {...entryActions("education", index, item)}><div className="grid gap-4 sm:grid-cols-2"><Field label="Institution" value={item.institution} onChange={(value) => patchList("education", index, { institution: value })} /><Field label="Degree or qualification" value={item.qualification} onChange={(value) => patchList("education", index, { qualification: value })} /><Field label="Specialization" value={item.field} onChange={(value) => patchList("education", index, { field: value })} /><Field label="Start date" value={item.startDate} placeholder="e.g. 2022" onChange={(value) => patchList("education", index, { startDate: value })} /><Field label="Completion or expected date" value={item.endDate} placeholder="e.g. 2026 or Ongoing" onChange={(value) => patchList("education", index, { endDate: value })} /><Field label="Academic details" value={item.detail} onChange={(value) => patchList("education", index, { detail: value })} /></div></EntryFrame>)}</section>

        <section className="space-y-4">{sectionTitle("Experience", "experience", () => setProfessional((current) => ({ ...current, experience: [...current.experience, newItem<ResumeExperience>({ organization: "", role: "", startDate: "", endDate: "", summary: "", visible: true })] })), "Add experience")}{professional.experience.map((item, index) => <EntryFrame key={item.id} title={`Experience ${index + 1}`} {...entryActions("experience", index, item)}><div className="grid gap-4 sm:grid-cols-2"><Field label="Organization" value={item.organization} onChange={(value) => patchList("experience", index, { organization: value })} /><Field label="Role" value={item.role} onChange={(value) => patchList("experience", index, { role: value })} /><Field label="Start date" value={item.startDate} onChange={(value) => patchList("experience", index, { startDate: value })} /><Field label="End date" value={item.endDate} placeholder="Present, if current" onChange={(value) => patchList("experience", index, { endDate: value })} /><div className="sm:col-span-2"><Field label="Description" value={item.summary} multiline onChange={(value) => patchList("experience", index, { summary: value })} /></div></div></EntryFrame>)}</section>

        <section className="space-y-4">{sectionTitle("Technical skills", "skillGroups", () => setProfessional((current) => ({ ...current, skillGroups: [...current.skillGroups, newItem<ResumeSkillGroup>({ category: "", skills: [], visible: true })] })), "Add category")}{professional.skillGroups.map((item, index) => <EntryFrame key={item.id} title={`Skill group ${index + 1}`} {...entryActions("skillGroups", index, item)}><div className="grid gap-4 sm:grid-cols-2"><Field label="Category" value={item.category} onChange={(value) => patchList("skillGroups", index, { category: value })} /><Field label="Skills (comma separated)" value={item.skills.join(", ")} onChange={(value) => patchList("skillGroups", index, { skills: value.split(",").map((skill) => skill.trim()).filter(Boolean) })} /></div></EntryFrame>)}</section>

        <section className="space-y-4">{sectionTitle("Certifications & achievements", "achievements", () => setProfessional((current) => ({ ...current, achievements: [...current.achievements, newItem<ResumeAchievement>({ title: "", issuer: "", date: "", url: "", detail: "", visible: true })] })), "Add achievement")}{professional.achievements.map((item, index) => <EntryFrame key={item.id} title={`Achievement ${index + 1}`} {...entryActions("achievements", index, item)}><div className="grid gap-4 sm:grid-cols-2"><Field label="Title" value={item.title} onChange={(value) => patchList("achievements", index, { title: value })} /><Field label="Issuer" value={item.issuer} onChange={(value) => patchList("achievements", index, { issuer: value })} /><Field label="Date" value={item.date} onChange={(value) => patchList("achievements", index, { date: value })} /><Field label="Credential URL (http or https)" value={item.url} onChange={(value) => patchList("achievements", index, { url: value })} /><div className="sm:col-span-2"><Field label="Details" value={item.detail} multiline onChange={(value) => patchList("achievements", index, { detail: value })} /></div></div></EntryFrame>)}</section>

        <section className="space-y-4">{sectionTitle("Professional links", "links", () => setProfessional((current) => ({ ...current, links: [...current.links, newItem({ label: "", url: "", visible: true })] })), "Add link")}{professional.links.map((item, index) => <EntryFrame key={item.id} title={`Link ${index + 1}`} {...entryActions("links", index, item)}><div className="grid gap-4 sm:grid-cols-2"><Field label="Label" value={item.label} placeholder="GitHub, LinkedIn, etc." onChange={(value) => patchList("links", index, { label: value })} /><Field label="Verified URL" value={item.url} placeholder="https://… or mailto:…" onChange={(value) => patchList("links", index, { url: value })} /></div></EntryFrame>)}</section>

        <section className="space-y-4"><h2 className="text-lg font-semibold text-[#20251F]">Selected projects</h2><p className="text-sm text-[#5B625A]">Choose from published projects already in your portfolio. An empty selection includes all published projects.</p><div className="grid gap-2 sm:grid-cols-2">{projects.map((project) => <label className="flex min-h-11 items-start gap-3 rounded-md border border-[#E2E5E0] p-3 text-sm text-[#30382F]" key={project.slug}><input checked={professional.selectedProjectSlugs.length === 0 || professional.selectedProjectSlugs.includes(project.slug)} className="mt-0.5 accent-[#354B3D]" onChange={(event) => setProfessional((current) => { const slugs = current.selectedProjectSlugs.length === 0 ? projects.map((item) => item.slug) : current.selectedProjectSlugs; const updated = event.target.checked ? [...new Set([...slugs, project.slug])] : slugs.filter((slug) => slug !== project.slug); return { ...current, selectedProjectSlugs: updated.length === projects.length ? [] : updated }; })} type="checkbox" /><span><span className="block font-medium">{project.title}</span><span className="mt-0.5 block text-xs text-[#626960]">{project.summary}</span></span></label>)}</div></section>
      </div>
      <div className="mt-7 flex justify-end border-t border-[#E5E7E2] pt-5"><button className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#25372D] px-4 text-sm font-medium text-white hover:bg-[#1B2921] disabled:opacity-60" disabled={busy} onClick={() => void saveProfile()} type="button"><Save className="h-4 w-4" />Save professional profile</button></div>
    </section>

    <section className="space-y-4 rounded-lg border border-[#DDE1DA] bg-white p-5 sm:p-6"><div><h2 className="text-lg font-semibold text-[#20251F]">Version history</h2><p className="mt-1 text-sm text-[#5B625A]">Draft uploads stay private until published. Publishing archives the previous version; publish it again to restore it.</p></div>
      {versions.length ? <div className="space-y-3">{versions.map((version) => <article className="flex flex-col gap-3 rounded-md border border-[#E2E5E0] p-4 sm:flex-row sm:items-center sm:justify-between" key={version.id}><div className="flex min-w-0 items-start gap-3"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#53695B]" /><div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><h3 className="break-words font-medium text-[#20251F]">{version.title}</h3><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${version.status === "published" ? "bg-emerald-50 text-emerald-800" : version.status === "draft" ? "bg-amber-50 text-amber-900" : "bg-[#F0F1EE] text-[#4F564F]"}`}>{version.status}</span></div><p className="mt-1 break-all text-xs text-[#626960]">Version {version.version} · {version.originalFilename} · {fileSize(version.sizeBytes)}</p><p className="mt-1 text-xs text-[#626960]">Uploaded {shortDate(version.createdAt)}{version.publishedAt ? ` · Published ${shortDate(version.publishedAt)}` : ""}</p></div></div><div className="flex flex-wrap gap-2 sm:shrink-0"><a aria-label={`Preview ${version.title}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#D8DCD5] px-3 text-sm text-[#30382F] hover:bg-[#F4F5F2]" href={`/api/admin/resume/preview?id=${encodeURIComponent(version.id)}`} target="_blank" rel="noreferrer"><Eye className="h-4 w-4" />Preview</a><a aria-label={`Download ${version.title}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#D8DCD5] px-3 text-sm text-[#30382F] hover:bg-[#F4F5F2]" href={`/api/admin/resume/preview?id=${encodeURIComponent(version.id)}&download=1`}><Download className="h-4 w-4" />Download</a>{version.status !== "published" ? <><button className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-[#25372D] px-3 text-sm font-medium text-white hover:bg-[#1B2921] disabled:opacity-60" disabled={busy} onClick={() => void publish(version)} type="button"><Check className="h-4 w-4" />{version.status === "archived" ? "Restore" : "Publish"}</button><button aria-label={`Delete version ${version.version}`} className="inline-flex min-h-9 items-center gap-1 rounded-md border border-red-200 px-2.5 text-sm text-red-800 hover:bg-red-50 disabled:opacity-50" disabled={busy} onClick={() => void removeVersion(version)} type="button"><X className="h-4 w-4" />Delete</button></> : <span className="inline-flex min-h-9 items-center rounded-md bg-emerald-50 px-3 text-xs font-medium text-emerald-900">Active public version</span>}</div></article>)}</div> : <div className="rounded-md border border-dashed border-[#D8DCD5] p-8 text-center text-sm text-[#5B625A]">No résumé versions have been uploaded.</div>}
    </section>
  </div>;
}
