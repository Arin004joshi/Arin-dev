import type { Metadata } from "next"
import { ProjectsExplorer } from "@/components/projects-explorer"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { allProjects } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Software Engineering Projects",
  description:
    "Explore full-stack, Web3, and real-time web projects built by full-stack developer Arin Kumar Joshi.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Software Engineering Projects | Arin Kumar Joshi",
    description:
      "A collection of full-stack, Web3, and interactive web projects by Arin Kumar Joshi.",
    url: "/projects",
    type: "website",
  },
}

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader current="projects" />
      <main id="top">
        <ProjectsExplorer projects={allProjects()} />
      </main>
      <SiteFooter />
    </>
  )
}
