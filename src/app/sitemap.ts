import { newsStories } from "@/lib/news";
import { MetadataRoute } from "next";
import { getSafePayload } from "@/lib/payload";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.sdcinitiative.com";

  // Static routes
  const routes = [
    "",
    "/about",
    "/contact",
    "/media",
    "/news",
    ...newsStories.map((story) => `/news/${story.slug}`),
    "/sustainable-conversations",
    "/ground-work",
    "/programmes",
    "/programmes/civic-dialogue",
    "/programmes/ideas-to-impact",
    "/programmes/thinkspace",
    "/get-involved",
    "/careers",
    "/data-tools",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  try {
    const payload = await getSafePayload();
    if (!payload) return routes;

    // Fetch publications
    const publications = await payload.find({
      collection: "publications",
      limit: 100,
    });

    const pubRoutes = publications.docs.map((pub: any) => ({
      url: `${baseUrl}/research/${pub.slug}`,
      lastModified: new Date(pub.updatedAt || pub.publishDate || new Date()),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

    return [...routes, ...pubRoutes];
  } catch (error) {
    console.error("Error generating dynamic sitemap:", error);
    return routes;
  }
}
