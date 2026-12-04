// Mirrors the Go backend's content types.
export interface L {
  en: string
  de: string
}

export interface Profile {
  name: string
  title: string
  tagline: L
  summary: L
  location: string
  email: string
  phone: string
  linkedin: string
  github: string
  languages: { name: L; level: string }[]
  keywords: string[]
}

export interface Experience {
  company: string
  role: L
  location: string
  start: string
  end: string
  highlights: L[]
  tech: string[]
}

export interface Project {
  slug: string
  name: string
  client?: string
  period?: string
  description: L
  highlights: L[]
  tech: string[]
  featured: boolean
  repo?: string
}

export interface SkillCategory {
  category: L
  items: string[]
}

export interface Education {
  degree: L
  institution: string
  location: string
  start: string
  end: string
  thesis?: L
}

export interface GitHubRepo {
  name: string
  description: string
  html_url: string
  language: string
  stargazers_count: number
  forks_count: number
  topics: string[]
  updated_at: string
}

export interface GitHubStats {
  public_repos: number
  followers: number
  total_stars: number
  languages: Record<string, number>
}
