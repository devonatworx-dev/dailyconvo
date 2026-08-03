import type { MetadataRoute } from "next"
import { LESSONS } from "@/lib/curriculum"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://dailyconvo.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ]

  // Only Day 1 needs indexing — curriculum pages are navigated, not searched
  const lessonRoutes: MetadataRoute.Sitemap = LESSONS.map((l) => ({
    url: `${SITE_URL}/dailyconvo/lesson/${l.day}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: l.day === 1 ? 0.7 : 0,
  }))

  return [...staticRoutes, ...lessonRoutes]
}
