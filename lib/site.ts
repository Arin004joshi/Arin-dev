function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || process.env.NEXT_SITE_URL
  if (explicit) return explicit.replace(/\/+$/, "")
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return "https://arin004joshi.github.io/arin"
}

export const SITE = {
  name: "Arin Kumar Joshi",
  role: "Full-stack developer. I build products and break things so you don't have to.",
  lede: "21-year-old builder, always tinkering with something new.",
  title: "Arin Kumar Joshi | Full-Stack Developer",
  description:
    "Arin Kumar Joshi is a full-stack developer building modern web applications with Next.js, React, TypeScript, Node.js, Prisma, PostgreSQL, MongoDB, and Solana.",
  keywords: [
    "Arin Kumar Joshi",
    "Arin",
    "full-stack developer",
    "software engineer",
    "Next.js developer",
    "React developer",
    "TypeScript",
    "Node.js",
    "Solana",
  ],
  email: "arinkumarjoshi2004@gmail.com",
  cv: "",
  github: "https://github.com/Arin004joshi",
  githubUser: "Arin004joshi",
  x: "https://x.com/arin4427",
  linkedin: "",
  url: siteUrl(),
}

export const ABOUT = {
  currently: {
    text: "Working as a full-stack developer intern at ",
    link: { label: "Kapybara", href: "https://kapybara.company" },
    after: ", shipping features across the stack.",
  },
  focus:
    "Full-stack web development: Next.js and React front ends, Node.js and Express APIs, Prisma with PostgreSQL and MongoDB, and on-chain payments with Solana.",
  stack: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "Prisma",
    "PostgreSQL",
    "MongoDB",
    "Tailwind",
    "Vite",
    "Solana",
    "Python",
  ],
}

export const EXPERIENCE = [
  {
    company: "Kapybara",
    role: "Full-Stack Developer Intern",
    period: "Mar 2026 – May 2026",
    href: "https://kapybara.company",
  },
  {
    company: "Nexus-E1",
    role: "Open Source Contributor",
    period: "Aug 2025 – Oct 2025",
    href: "",
  },
]

export const EDUCATION = {
  school: "Siksha O Anusandhan, Bhubaneswar",
  degree: "B.Tech, Computer Science and Engineering",
  period: "2023 – 2027",
}