import type {
  Education,
  Experience,
  GitHubRepo,
  GitHubStats,
  Profile,
  Project,
  SkillCategory,
} from "./types";
import fallbackProfile from "@/data/profile.json";
import fallbackExperience from "@/data/experience.json";
import fallbackProjects from "@/data/projects.json";
import fallbackSkills from "@/data/skills.json";
import fallbackEducation from "@/data/education.json";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

async function get<T>(path: string, fallback: T | null): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    if (fallback !== null) return fallback;
    throw err;
  }
}

// Content endpoints fall back to a build-time snapshot so the site renders
// instantly and stays functional when the API is cold or unreachable.
export const api = {
  profile: () => get<Profile>("/api/v1/profile", fallbackProfile as Profile),
  experience: () => get<Experience[]>("/api/v1/experience", fallbackExperience as Experience[]),
  projects: () => get<Project[]>("/api/v1/projects", fallbackProjects as Project[]),
  skills: () => get<SkillCategory[]>("/api/v1/skills", fallbackSkills as SkillCategory[]),
  education: () => get<Education[]>("/api/v1/education", fallbackEducation as Education[]),
  githubRepos: () => get<GitHubRepo[]>("/api/v1/github/repos", null),
  githubStats: () => get<GitHubStats>("/api/v1/github/stats", null),
  contact: async (payload: { name: string; email: string; subject: string; message: string }) => {
    const res = await fetch(`${API_URL}/api/v1/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.status === 429) throw new Error("rate_limited");
    if (!res.ok) throw new Error("failed");
    return res.json();
  },
};

// Static fallbacks, usable synchronously for first paint.
export const fallback = {
  profile: fallbackProfile as Profile,
  experience: fallbackExperience as Experience[],
  projects: fallbackProjects as Project[],
  skills: fallbackSkills as SkillCategory[],
  education: fallbackEducation as Education[],
};
