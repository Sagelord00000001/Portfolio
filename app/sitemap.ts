import type { MetadataRoute } from "next"

const BASE_URL = "https://sage.getaelionix.com"

const projectSlugs = [
  "naija-audit",
  "naija-property",
  "ijenwa-fertility-clinic",
  "esct-verification-portal",
  "riverdale-edtech",
  "aelionix-content-ops",
  "aelionix-agency",
  "fake-news-detector",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projectSlugs.map((slug) => ({
    url: `${BASE_URL}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }))

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ]
}
