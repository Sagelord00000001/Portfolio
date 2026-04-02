import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getProject, getAllProjects } from "@/lib/projects"
import ProjectPageLayout from "@/components/project-page-layout"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    return { title: "Project Not Found" }
  }

  return {
    title: project.title,
    description: project.tagline,
    alternates: {
      canonical: `https://sage.getaelionix.com/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} — Sage Okonkwo`,
      description: project.tagline,
      url: `https://sage.getaelionix.com/projects/${slug}`,
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) {
    notFound()
  }

  return <ProjectPageLayout project={project} />
}
