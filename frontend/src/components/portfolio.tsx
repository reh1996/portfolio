"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { api, fallback } from "@/lib/api";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Hero } from "./sections/hero";
import { About } from "./sections/about";
import { Stack } from "./sections/stack";
import { Experience } from "./sections/experience";
import { Projects } from "./sections/projects";
import { Education } from "./sections/education";
import { Contact } from "./sections/contact";

// Heavy visual effect: load client-side only, after hydration.
const DynamicBackground = dynamic(
  () => import("./ui/dynamic-background").then((m) => m.DynamicBackground),
  { ssr: false },
);

export function Portfolio() {
  // Render the bundled snapshot immediately (also what SSR emits for SEO),
  // then refresh from the Go API once mounted.
  const [content, setContent] = useState(fallback);

  useEffect(() => {
    let cancelled = false;
    Promise.all([api.profile(), api.experience(), api.projects(), api.skills(), api.education()])
      .then(([profile, experience, projects, skills, education]) => {
        if (!cancelled) setContent({ profile, experience, projects, skills, education });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <DynamicBackground />
      <Nav email={content.profile.email} />
      <main>
        <Hero />
        <About profile={content.profile} />
        <Stack items={content.skills} keywords={content.profile.keywords} />
        <Experience items={content.experience} />
        <Projects items={content.projects} />
        <Education items={content.education} />
        <Contact profile={content.profile} />
      </main>
      <Footer
        github={content.profile.github}
        linkedin={content.profile.linkedin}
        email={content.profile.email}
      />
    </>
  );
}
