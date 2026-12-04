import { useEffect, useState } from 'react'
import type { Education as Edu, Experience as Exp, Profile, Project, SkillCategory } from '../types/content'
import { api } from '../lib/api'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Experience } from '../sections/Experience'
import { Projects } from '../sections/Projects'
import { Skills } from '../sections/Skills'
import { GitHub } from '../sections/GitHub'
import { Education } from '../sections/Education'
import { Contact } from '../sections/Contact'
import { Footer } from '../components/Footer'

interface Content {
  profile: Profile
  experience: Exp[]
  projects: Project[]
  skills: SkillCategory[]
  education: Edu[]
}

export function Home() {
  const [content, setContent] = useState<Content | null>(null)

  useEffect(() => {
    let cancelled = false
    Promise.all([api.profile(), api.experience(), api.projects(), api.skills(), api.education()]).then(
      ([profile, experience, projects, skills, education]) => {
        if (!cancelled) setContent({ profile, experience, projects, skills, education })
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  // Content resolves instantly from the bundled fallback, so no spinner needed.
  if (!content) return <div className="min-h-svh bg-bg" />

  return (
    <>
      <main>
        <Hero profile={content.profile} />
        <About profile={content.profile} />
        <Experience items={content.experience} />
        <Projects items={content.projects} />
        <Skills items={content.skills} />
        <GitHub profileUrl={content.profile.github} />
        <Education items={content.education} />
        <Contact profile={content.profile} />
      </main>
      <Footer github={content.profile.github} linkedin={content.profile.linkedin} email={content.profile.email} />
    </>
  )
}
