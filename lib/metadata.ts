import type { Metadata } from "next";

import { siteSettings } from "@/data/site";

const baseTitle = siteSettings.name;

export function createMetadata(
  title: string,
  description: string,
  pathname = "/",
): Metadata {
  const fullTitle = title === "Accueil" ? baseTitle : `${title} | ${baseTitle}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "fr_FR",
      url: pathname,
      siteName: baseTitle,
      images: [
        {
          url: "/images/hero-palais-rohan-strasbourg.jpg",
          width: 1600,
          height: 900,
          alt: "Façade du palais Rohan sur l'Ill, à Strasbourg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/hero-palais-rohan-strasbourg.jpg"],
    },
  };
}
