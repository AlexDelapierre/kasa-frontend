import type { MetadataRoute } from "next";
import { getProperties } from "@/api";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: properties = [] } = await getProperties();
  const paths = [
    "/",
    "/about",
    ...properties.map((property) => `/properties/${property.slug}`),
  ];

  return paths.map((path) => ({ url: `${process.env.SITE_URL}${path}` }));
}
