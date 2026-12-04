"use client";

import type { L } from "@/lib/types";

/* ---------- small form primitives, styled to the site theme ---------- */

export const inputCls =
  "w-full rounded border border-line bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors focus:border-accent";

export function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-xs text-muted">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={inputCls} />
    </label>
  );
}

export function AreaField({
  label,
  value,
  onChange,
  rows = 3,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block font-mono text-xs text-muted">
        {label}
        {hint && <span className="ml-2 text-muted/60">({hint})</span>}
      </span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className={`${inputCls} resize-y`}
      />
    </label>
  );
}

/** Bilingual single-line field pair. */
export function LField({ label, value, onChange }: { label: string; value: L; onChange: (v: L) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={`${label} (EN)`} value={value.en} onChange={(en) => onChange({ ...value, en })} />
      <Field label={`${label} (DE)`} value={value.de} onChange={(de) => onChange({ ...value, de })} />
    </div>
  );
}

/** Bilingual textarea pair. */
export function LAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: L;
  onChange: (v: L) => void;
  rows?: number;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <AreaField label={`${label} (EN)`} value={value.en} onChange={(en) => onChange({ ...value, en })} rows={rows} />
      <AreaField label={`${label} (DE)`} value={value.de} onChange={(de) => onChange({ ...value, de })} rows={rows} />
    </div>
  );
}

/* ---------- conversions between form text and content shapes ---------- */

/** []L <-> two textareas with one entry per line (EN/DE lines aligned by index). */
export function linesToL(en: string, de: string): L[] {
  const enLines = en.split("\n").map((l) => l.trim()).filter(Boolean);
  const deLines = de.split("\n").map((l) => l.trim()).filter(Boolean);
  const n = Math.max(enLines.length, deLines.length);
  return Array.from({ length: n }, (_, i) => ({
    en: enLines[i] ?? deLines[i] ?? "",
    de: deLines[i] ?? enLines[i] ?? "",
  }));
}

export function lToLines(items: L[] | undefined): { en: string; de: string } {
  return {
    en: (items ?? []).map((l) => l.en).join("\n"),
    de: (items ?? []).map((l) => l.de).join("\n"),
  };
}

export function csvToList(v: string): string[] {
  return v.split(",").map((s) => s.trim()).filter(Boolean);
}

export function listToCsv(items: string[] | undefined): string {
  return (items ?? []).join(", ");
}

/* ---------- shared list-item chrome ---------- */

export function ItemCard({
  title,
  onRemove,
  onMoveUp,
  onMoveDown,
  children,
}: {
  title: string;
  onRemove: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4 md:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-base text-ink uppercase">{title || "—"}</h3>
        <div className="flex gap-1.5">
          {onMoveUp && (
            <button type="button" onClick={onMoveUp} className="rounded border border-line px-2 py-1 text-xs text-muted hover:text-ink" aria-label="Move up">
              ↑
            </button>
          )}
          {onMoveDown && (
            <button type="button" onClick={onMoveDown} className="rounded border border-line px-2 py-1 text-xs text-muted hover:text-ink" aria-label="Move down">
              ↓
            </button>
          )}
          <button
            type="button"
            onClick={onRemove}
            className="rounded border border-line px-2 py-1 text-xs text-error transition-colors hover:border-error"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded border border-dashed border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
    >
      + {label}
    </button>
  );
}
