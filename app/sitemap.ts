import type { MetadataRoute } from "next";
import { getCabins } from "@/app/_lib/data-service";
import { PUBLIC_ROUTES, SITE_URL } from "@/app/_lib/constants";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cabins = await getCabins().catch(() => []);
  const now = new Date();

  return [
    ...PUBLIC_ROUTES.map(({ path, priority }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority,
    })),
    ...cabins.map((cabin) => ({
      url: `${SITE_URL}/cabins/${cabin.id}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
