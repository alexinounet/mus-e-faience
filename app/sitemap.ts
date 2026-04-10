import type { MetadataRoute } from "next";

import { collectionItems } from "@/data/collections";
import { exhibitionItems } from "@/data/exhibitions";
import { newsPosts } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://musee-faience.example";
  const staticPages = [
    "",
    "/musee",
    "/collections",
    "/expositions",
    "/visiter",
    "/ateliers-evenements",
    "/actualites",
    "/billetterie",
    "/contact",
    "/mentions-legales",
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
    })),
    ...collectionItems.map((item) => ({
      url: `${baseUrl}/collections/${item.slug}`,
      lastModified: new Date(),
    })),
    ...exhibitionItems.map((item) => ({
      url: `${baseUrl}/expositions/${item.slug}`,
      lastModified: new Date(),
    })),
    ...newsPosts.map((post) => ({
      url: `${baseUrl}/actualites/${post.slug}`,
      lastModified: new Date(post.publishedAt),
    })),
  ];
}
