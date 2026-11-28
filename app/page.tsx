import type { Metadata } from "next"
import Link from "next/link"
import { ContribCard } from "@/components/contrib-card"
import { ContactDialog } from "@/components/contact-dialog"
import { CopyEmailButton } from "@/components/copy-email-button"
import { DeskFigure } from "@/components/desk-figure"
import { GearsFigure } from "@/components/gears-figure"
import { ArrowIcon, GitHubIcon, XIcon } from "@/components/icons"
import { ProjectCards } from "@/components/project-cards"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getContributionGraph } from "@/lib/contributions"
import { featuredProjects } from "@/lib/projects"
import { ABOUT, EDUCATION, EXPERIENCE, SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: { absolute: SITE.title },
  description:
    "Portfolio of Arin Kumar Joshi, a full-stack developer building web applications with Next.js, React, TypeScript, Node.js, Prisma, PostgreSQL, MongoDB, and Solana.",
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.title,
    description:
      "Explore full-stack and Web3 projects by Arin Kumar Joshi, built with Next.js, React, TypeScript, Node.js, Prisma, and Solana.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: "Full-stack developer portfolio featuring Next.js, React, TypeScript, Node.js, and Solana projects.",
  },
}

export default async function HomePage() {
  const graph = await getContributionGraph(SITE.githubUser)

  return (
    <>
      <SiteHeader />

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <div>
              <div className="hero-id">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="avatar" src="/images/arin.jpg" alt="Arin Kumar Joshi" width={64} height={64} />
                <div>
                  <h1>{SITE.name}</h1>
                  <p className="role">{SITE.role}</p>
                </div>
              </div>
              <p className="lede">{SITE.lede}</p>
            </div>
            <div className="actions">
              <a className="btn btn-solid" href="#projects">
                View projects
              </a>
              <a className="btn" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
          <DeskFigure />
          <ul className="socials" aria-label="Elsewhere">
            <li>
              <a href={SITE.github} target="_blank" rel="noopener">
                <GitHubIcon />
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.x} target="_blank" rel="noopener">
                <XIcon />
                X
              </a>
            </li>
            <li>
              <CopyEmailButton email={SITE.email} social />
            </li>
          </ul>
        </section>

        <section className="rows" id="about" aria-label="About">
          <div className="row">
            <h2>Focus</h2>
            <p>{ABOUT.focus}</p>
          </div>
          <div className="row">
            <h2>Stack</h2>
            <p className="inline-list">
              {ABOUT.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </p>
          </div>
          <div className="row">
            <h2>Experience</h2>
            <ul className="xp">
              {EXPERIENCE.map((job) => (
                <li key={job.company}>
                  <p className="xp-role">
                    <span>
                      <b>{job.role}</b> ·{" "}
                      {job.href ? (
                        <a href={job.href} target="_blank" rel="noopener">
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </span>
                    <span className="xp-period">{job.period}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="row">
            <h2>Education</h2>
            <div className="xp">
              <p className="xp-role">
                <span>
                  <b>{EDUCATION.degree}</b> · {EDUCATION.school}
                </span>
                <span className="xp-period">{EDUCATION.period}</span>
              </p>
            </div>
          </div>
        </section>

        <section className="block" id="projects">
          <div className="block-head">
            <h2>Selected projects</h2>
            <Link className="link" href="/projects">
              All projects <ArrowIcon />
            </Link>
          </div>
          <ProjectCards projects={featuredProjects()} />
        </section>

        <section className="block" id="github">
          <div className="block-head">
            <h2>GitHub activity</h2>
            <a className="link" href={SITE.github} target="_blank" rel="noopener">
              @{SITE.githubUser} <ArrowIcon />
            </a>
          </div>
          <ContribCard graph={graph} />
        </section>

        <section className="block contact" id="contact">
          <div className="contact-text">
            <div>
              <h2 className="contact-line">Open to new opportunities.</h2>
              <p className="contact-note">Internships, freelance projects, or just a good conversation about building things. Tell me what you&apos;re working on.</p>
            </div>
            <div className="contact-alt">
              <ContactDialog email={SITE.email} />
              <CopyEmailButton email={SITE.email} social />
              <a className="social-btn" href={SITE.x} target="_blank" rel="noopener">
                X
              </a>
            </div>
          </div>
          <GearsFigure />
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
