"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { fetchContent, saveSection, type ContentDoc, type SectionKey } from "@/lib/admin-api";
import { useMounted } from "@/lib/hooks";
import { inputCls } from "./fields";
import { EducationEditor, ExperienceEditor, ProfileEditor, ProjectsEditor, SkillsEditor } from "./editors";

const TABS: { key: SectionKey; label: string }[] = [
  { key: "profile", label: "Profile" },
  { key: "experience", label: "Experience" },
  { key: "projects", label: "Projects" },
  { key: "skills", label: "Skills" },
  { key: "education", label: "Education" },
];

type SaveState = { state: "idle" } | { state: "saving" } | { state: "saved" } | { state: "error"; message: string };

export function AdminPanel() {
  const mounted = useMounted();
  // Lazy-restored from the session; the component renders nothing until
  // mounted, so SSR and hydration output stay identical.
  const [token, setToken] = useState<string | null>(() =>
    typeof window === "undefined" ? null : sessionStorage.getItem("admin_token"),
  );
  const [tokenInput, setTokenInput] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [doc, setDoc] = useState<ContentDoc | null>(null);
  const [dirty, setDirty] = useState<Set<SectionKey>>(new Set());
  const [tab, setTab] = useState<SectionKey>("profile");
  const [save, setSave] = useState<SaveState>({ state: "idle" });

  // Load content once authenticated
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    fetchContent(token)
      .then((d) => {
        if (!cancelled) {
          setDoc(d);
          setLoginError(null);
        }
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setToken(null);
        sessionStorage.removeItem("admin_token");
        setLoginError(
          err.message === "unauthorized"
            ? "Invalid token."
            : err.message === "disabled"
              ? "Admin is disabled on the server (set ADMIN_TOKEN)."
              : "Could not reach the API.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    const t = tokenInput.trim();
    if (!t) return;
    sessionStorage.setItem("admin_token", t);
    setToken(t);
  };

  const logout = () => {
    sessionStorage.removeItem("admin_token");
    setToken(null);
    setDoc(null);
    setDirty(new Set());
  };

  const updateSection = useCallback(<K extends SectionKey>(key: K, value: ContentDoc[K]) => {
    setDoc((d) => (d ? { ...d, [key]: value } : d));
    setDirty((prev) => new Set(prev).add(key));
    setSave({ state: "idle" });
  }, []);

  const saveCurrent = async () => {
    if (!token || !doc) return;
    setSave({ state: "saving" });
    try {
      await saveSection(token, tab, doc[tab]);
      setDirty((prev) => {
        const next = new Set(prev);
        next.delete(tab);
        return next;
      });
      setSave({ state: "saved" });
    } catch (err) {
      setSave({ state: "error", message: err instanceof Error ? err.message : "failed" });
    }
  };

  /* ---------------- login screen ---------------- */
  if (!mounted) return null;
  if (!token || !doc) {
    return (
      <main className="flex min-h-svh items-center justify-center px-6">
        <form onSubmit={login} className="w-full max-w-sm rounded-lg border border-line bg-surface p-8">
          <h1 className="display mb-1 text-2xl text-ink">
            Admin<span className="text-accent">.</span>
          </h1>
          <p className="mb-6 text-sm text-muted">Enter the admin token to edit site content.</p>
          <label className="mb-4 block">
            <span className="mb-1 block font-mono text-xs text-muted">Admin token</span>
            <input
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              className={inputCls}
              autoFocus
            />
          </label>
          {loginError && <p className="text-error mb-4 text-sm">{loginError}</p>}
          {token && !doc && !loginError && <p className="mb-4 text-sm text-muted">Loading…</p>}
          <button
            type="submit"
            className="bg-accent-fill w-full rounded px-6 py-3 font-display text-base tracking-wide text-[#212121] uppercase"
          >
            Unlock
          </button>
        </form>
      </main>
    );
  }

  /* ---------------- editor ---------------- */
  return (
    <main className="mx-auto min-h-svh max-w-5xl px-6 py-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="display text-3xl text-ink">
            Content Admin<span className="text-accent">.</span>
          </h1>
          <p className="mt-1 text-sm text-muted">
            Changes go live on the public site immediately after saving.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" className="rounded border border-line px-4 py-2 text-sm text-muted hover:text-ink">
            View site
          </Link>
          <button type="button" onClick={logout} className="rounded border border-line px-4 py-2 text-sm text-muted hover:text-ink">
            Lock
          </button>
        </div>
      </header>

      {/* tabs */}
      <div className="mb-6 flex flex-wrap gap-1.5 border-b border-line pb-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => {
              setTab(t.key);
              setSave({ state: "idle" });
            }}
            className={`rounded px-4 py-2 font-display text-sm tracking-wide uppercase transition-colors ${
              tab === t.key ? "bg-accent-fill text-[#212121]" : "text-muted hover:text-ink"
            }`}
          >
            {t.label}
            {dirty.has(t.key) && <span className="text-error ml-1.5" aria-label="unsaved changes">●</span>}
          </button>
        ))}
      </div>

      {/* active editor */}
      <div className="pb-28">
        {tab === "profile" && <ProfileEditor value={doc.profile} onChange={(v) => updateSection("profile", v)} />}
        {tab === "experience" && <ExperienceEditor value={doc.experience} onChange={(v) => updateSection("experience", v)} />}
        {tab === "projects" && <ProjectsEditor value={doc.projects} onChange={(v) => updateSection("projects", v)} />}
        {tab === "skills" && <SkillsEditor value={doc.skills} onChange={(v) => updateSection("skills", v)} />}
        {tab === "education" && <EducationEditor value={doc.education} onChange={(v) => updateSection("education", v)} />}
      </div>

      {/* sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <span role="status" aria-live="polite" className="text-sm">
            {save.state === "saved" && <span className="text-accent">Saved — live on the site.</span>}
            {save.state === "error" && <span className="text-error">Save failed: {save.message}</span>}
            {save.state === "idle" && dirty.has(tab) && <span className="text-muted">Unsaved changes in this section.</span>}
          </span>
          <button
            type="button"
            onClick={saveCurrent}
            disabled={save.state === "saving" || !dirty.has(tab)}
            className="bg-accent-fill rounded px-7 py-2.5 font-display text-base tracking-wide text-[#212121] uppercase disabled:opacity-40"
          >
            {save.state === "saving" ? "Saving…" : `Save ${tab}`}
          </button>
        </div>
      </div>
    </main>
  );
}
