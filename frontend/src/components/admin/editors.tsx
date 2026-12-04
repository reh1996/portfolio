"use client";

import type { Education, Experience, Profile, Project, SkillCategory } from "@/lib/types";
import {
  AddButton,
  AreaField,
  Field,
  ItemCard,
  LAreaField,
  LField,
  csvToList,
  lToLines,
  linesToL,
  listToCsv,
} from "./fields";

/* Helpers for list updates */
function updateAt<T>(arr: T[], i: number, next: T): T[] {
  return arr.map((item, idx) => (idx === i ? next : item));
}
function removeAt<T>(arr: T[], i: number): T[] {
  return arr.filter((_, idx) => idx !== i);
}
function move<T>(arr: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

const emptyL = { en: "", de: "" };

/* ---------------- Profile ---------------- */

export function ProfileEditor({ value, onChange }: { value: Profile; onChange: (p: Profile) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Name" value={value.name} onChange={(name) => onChange({ ...value, name })} />
        <Field label="Title" value={value.title} onChange={(title) => onChange({ ...value, title })} />
      </div>
      <LField label="Tagline" value={value.tagline} onChange={(tagline) => onChange({ ...value, tagline })} />
      <LAreaField label="Summary" value={value.summary} onChange={(summary) => onChange({ ...value, summary })} rows={5} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Location" value={value.location} onChange={(location) => onChange({ ...value, location })} />
        <Field label="Email" value={value.email} onChange={(email) => onChange({ ...value, email })} />
        <Field label="Phone" value={value.phone} onChange={(phone) => onChange({ ...value, phone })} />
        <Field label="LinkedIn URL" value={value.linkedin} onChange={(linkedin) => onChange({ ...value, linkedin })} />
        <Field label="GitHub URL" value={value.github} onChange={(github) => onChange({ ...value, github })} />
      </div>
      <AreaField
        label="Keywords"
        hint="comma-separated, shown in marquee"
        value={listToCsv(value.keywords)}
        onChange={(v) => onChange({ ...value, keywords: csvToList(v) })}
        rows={2}
      />

      <div>
        <span className="mb-2 block font-mono text-xs text-muted">Languages</span>
        <div className="space-y-3">
          {value.languages.map((lang, i) => (
            <div key={i} className="flex flex-wrap items-end gap-3 rounded-lg border border-line p-3">
              <div className="min-w-32 flex-1">
                <Field label="Name (EN)" value={lang.name.en} onChange={(en) => onChange({ ...value, languages: updateAt(value.languages, i, { ...lang, name: { ...lang.name, en } }) })} />
              </div>
              <div className="min-w-32 flex-1">
                <Field label="Name (DE)" value={lang.name.de} onChange={(de) => onChange({ ...value, languages: updateAt(value.languages, i, { ...lang, name: { ...lang.name, de } }) })} />
              </div>
              <div className="min-w-28 flex-1">
                <Field label="Level" value={lang.level} onChange={(level) => onChange({ ...value, languages: updateAt(value.languages, i, { ...lang, level }) })} />
              </div>
              <button
                type="button"
                onClick={() => onChange({ ...value, languages: removeAt(value.languages, i) })}
                className="mb-0.5 rounded border border-line px-2 py-1.5 text-xs text-error hover:border-error"
              >
                Remove
              </button>
            </div>
          ))}
          <AddButton
            label="Add language"
            onClick={() => onChange({ ...value, languages: [...value.languages, { name: emptyL, level: "" }] })}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------- Experience ---------------- */

export function ExperienceEditor({ value, onChange }: { value: Experience[]; onChange: (v: Experience[]) => void }) {
  return (
    <div className="space-y-4">
      {value.map((exp, i) => {
        const highlights = lToLines(exp.highlights);
        return (
          <ItemCard
            key={i}
            title={exp.company}
            onRemove={() => onChange(removeAt(value, i))}
            onMoveUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
            onMoveDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Company" value={exp.company} onChange={(company) => onChange(updateAt(value, i, { ...exp, company }))} />
              <Field label="Location" value={exp.location} onChange={(location) => onChange(updateAt(value, i, { ...exp, location }))} />
              <Field label="Start (YYYY-MM)" value={exp.start} onChange={(start) => onChange(updateAt(value, i, { ...exp, start }))} />
              <Field label="End (YYYY-MM, empty = present)" value={exp.end} onChange={(end) => onChange(updateAt(value, i, { ...exp, end }))} />
            </div>
            <LField label="Role" value={exp.role} onChange={(role) => onChange(updateAt(value, i, { ...exp, role }))} />
            <div className="grid gap-3 sm:grid-cols-2">
              <AreaField
                label="Highlights (EN)"
                hint="one per line"
                value={highlights.en}
                onChange={(en) => onChange(updateAt(value, i, { ...exp, highlights: linesToL(en, highlights.de) }))}
                rows={6}
              />
              <AreaField
                label="Highlights (DE)"
                hint="one per line, align with EN"
                value={highlights.de}
                onChange={(de) => onChange(updateAt(value, i, { ...exp, highlights: linesToL(highlights.en, de) }))}
                rows={6}
              />
            </div>
            <AreaField
              label="Tech"
              hint="comma-separated"
              value={listToCsv(exp.tech)}
              onChange={(v) => onChange(updateAt(value, i, { ...exp, tech: csvToList(v) }))}
              rows={2}
            />
          </ItemCard>
        );
      })}
      <AddButton
        label="Add experience"
        onClick={() =>
          onChange([...value, { company: "", role: emptyL, location: "", start: "", end: "", highlights: [], tech: [] }])
        }
      />
    </div>
  );
}

/* ---------------- Projects ---------------- */

export function ProjectsEditor({ value, onChange }: { value: Project[]; onChange: (v: Project[]) => void }) {
  return (
    <div className="space-y-4">
      {value.map((p, i) => {
        const highlights = lToLines(p.highlights);
        return (
          <ItemCard
            key={i}
            title={p.name}
            onRemove={() => onChange(removeAt(value, i))}
            onMoveUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
            onMoveDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" value={p.name} onChange={(name) => onChange(updateAt(value, i, { ...p, name }))} />
              <Field label="Slug (unique id)" value={p.slug} onChange={(slug) => onChange(updateAt(value, i, { ...p, slug }))} />
              <Field label="Client (empty = personal project)" value={p.client ?? ""} onChange={(client) => onChange(updateAt(value, i, { ...p, client }))} />
              <Field label="Period (e.g. 2024 – 2025)" value={p.period ?? ""} onChange={(period) => onChange(updateAt(value, i, { ...p, period }))} />
              <Field label="Repository URL (optional)" value={p.repo ?? ""} onChange={(repo) => onChange(updateAt(value, i, { ...p, repo }))} />
              <label className="flex items-end gap-2 pb-1">
                <input
                  type="checkbox"
                  checked={p.featured}
                  onChange={(e) => onChange(updateAt(value, i, { ...p, featured: e.target.checked }))}
                  className="accent-accent h-4 w-4"
                />
                <span className="font-mono text-xs text-muted">Featured</span>
              </label>
            </div>
            <LAreaField label="Description" value={p.description} onChange={(description) => onChange(updateAt(value, i, { ...p, description }))} rows={2} />
            <div className="grid gap-3 sm:grid-cols-2">
              <AreaField
                label="Highlights (EN)"
                hint="one per line"
                value={highlights.en}
                onChange={(en) => onChange(updateAt(value, i, { ...p, highlights: linesToL(en, highlights.de) }))}
                rows={4}
              />
              <AreaField
                label="Highlights (DE)"
                hint="one per line, align with EN"
                value={highlights.de}
                onChange={(de) => onChange(updateAt(value, i, { ...p, highlights: linesToL(highlights.en, de) }))}
                rows={4}
              />
            </div>
            <AreaField
              label="Tech"
              hint="comma-separated"
              value={listToCsv(p.tech)}
              onChange={(v) => onChange(updateAt(value, i, { ...p, tech: csvToList(v) }))}
              rows={2}
            />
          </ItemCard>
        );
      })}
      <AddButton
        label="Add project"
        onClick={() =>
          onChange([
            ...value,
            { slug: `project-${value.length + 1}`, name: "", description: emptyL, highlights: [], tech: [], featured: true },
          ])
        }
      />
    </div>
  );
}

/* ---------------- Skills ---------------- */

export function SkillsEditor({ value, onChange }: { value: SkillCategory[]; onChange: (v: SkillCategory[]) => void }) {
  return (
    <div className="space-y-4">
      {value.map((cat, i) => (
        <ItemCard
          key={i}
          title={cat.category.en}
          onRemove={() => onChange(removeAt(value, i))}
          onMoveUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
          onMoveDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
        >
          <LField label="Category" value={cat.category} onChange={(category) => onChange(updateAt(value, i, { ...cat, category }))} />
          <AreaField
            label="Items"
            hint="comma-separated"
            value={listToCsv(cat.items)}
            onChange={(v) => onChange(updateAt(value, i, { ...cat, items: csvToList(v) }))}
            rows={2}
          />
        </ItemCard>
      ))}
      <AddButton label="Add category" onClick={() => onChange([...value, { category: emptyL, items: [] }])} />
    </div>
  );
}

/* ---------------- Education ---------------- */

export function EducationEditor({ value, onChange }: { value: Education[]; onChange: (v: Education[]) => void }) {
  return (
    <div className="space-y-4">
      {value.map((edu, i) => (
        <ItemCard
          key={i}
          title={edu.institution}
          onRemove={() => onChange(removeAt(value, i))}
          onMoveUp={i > 0 ? () => onChange(move(value, i, -1)) : undefined}
          onMoveDown={i < value.length - 1 ? () => onChange(move(value, i, 1)) : undefined}
        >
          <LField label="Degree" value={edu.degree} onChange={(degree) => onChange(updateAt(value, i, { ...edu, degree }))} />
          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Institution" value={edu.institution} onChange={(institution) => onChange(updateAt(value, i, { ...edu, institution }))} />
            <Field label="Location" value={edu.location} onChange={(location) => onChange(updateAt(value, i, { ...edu, location }))} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Start" value={edu.start} onChange={(start) => onChange(updateAt(value, i, { ...edu, start }))} />
              <Field label="End" value={edu.end} onChange={(end) => onChange(updateAt(value, i, { ...edu, end }))} />
            </div>
          </div>
          <LAreaField label="Thesis" value={edu.thesis ?? emptyL} onChange={(thesis) => onChange(updateAt(value, i, { ...edu, thesis }))} rows={2} />
        </ItemCard>
      ))}
      <AddButton
        label="Add education"
        onClick={() => onChange([...value, { degree: emptyL, institution: "", location: "", start: "", end: "" }])}
      />
    </div>
  );
}
