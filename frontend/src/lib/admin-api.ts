import type { Education, Experience, Profile, Project, SkillCategory } from "./types";

export interface ContentDoc {
  profile: Profile;
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  education: Education[];
}

export type SectionKey = keyof ContentDoc;

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export async function fetchContent(token: string): Promise<ContentDoc> {
  const res = await fetch(`${API_URL}/api/v1/admin/content`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (res.status === 503) throw new Error("disabled");
  if (!res.ok) throw new Error(`API ${res.status}`);
  return res.json();
}

export async function saveSection(token: string, section: SectionKey, data: unknown): Promise<void> {
  const res = await fetch(`${API_URL}/api/v1/admin/content/${section}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `API ${res.status}`);
  }
}
