import Image from "next/image";
import Link from "next/link";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { EditorialSplit } from "@/components/sections/editorial-split";
import { EventCard } from "@/components/sections/event-card";
import { ExhibitionCard } from "@/components/sections/exhibition-card";
import { ObjectCard } from "@/components/sections/object-card";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteBlock } from "@/components/sections/quote-block";
import { SectionHeading } from "@/components/sections/section-heading";
import { StructuredData } from "@/components/structured-data";
import { collectionItems } from "@/data/collections";
import { exhibitionItems } from "@/data/exhibitions";
import { eventItems } from "@/data/events";
import { homeGallery, homeStats, museumEditorialImage, quickVisitFacts, siteSettings } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Accueil",
  "Découvrez le Musée International de la Faïence, ses collections, son exposition du moment et toutes les informations pour préparer votre visite.",
);

export default function HomePage() {
  const featuredCollection = collectionItems.slice(0, 3);
  const currentExhibition = exhibitionItems.find((item) => item.status === "ongoing");
  const upcomingEvents = eventItems.slice(0, 3);

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Museum",
          name: siteSettings.name,
          description: siteSettings.description,
          telephone: siteSettings.phone,
          email: siteSettings.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: siteSettings.address,
            addressLocality: siteSettings.city,
            postalCode: siteSettings.postalCode,
            addressCountry: "FR",
          },
        }}
      />

      <PageHero
        eyebrow="Institution culturelle"
        title="La faïence comme mémoire vivante du geste, de la table et de l'ornement"
        description="Aux portes de Strasbourg, le musée fait dialoguer collections régionales, patrimoines européens et regards contemporains sur les arts du feu."
        image={museumEditorialImage}
        actions={[
          { href: "/billetterie", label: "Réserver ma visite" },
          { href: "/collections", label: "Explorer les collections", variant: "secondary" },
        ]}
      />

      <section className="content-grid py-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {homeStats.map((stat) => (
            <article
              key={stat.label}
              className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card"
            >
              <p className="font-display text-5xl text-faience">{stat.value}</p>
              <p className="mt-3 text-sm uppercase tracking-[0.24em] text-ink/60">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>

      <EditorialSplit
        eyebrow="Le musée"
        title="Un lieu patrimonial, éditorial et accueillant"
        paragraphs={[
          "Le Musée International de la Faïence défend une approche sensible et documentée de la céramique. Le parcours permanent traverse les usages, les formes et les techniques, de la table aux décors architecturaux.",
          "Pensé comme un lieu de transmission, il associe œuvres anciennes, récits de fabrication, gestes d'atelier et rendez-vous de médiation pour un public large.",
        ]}
        image={museumEditorialImage}
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Collections"
          title="Pièces emblématiques"
          description="Assiettes de prestige, vases de salon, pots d'apothicairerie et carreaux décoratifs composent un ensemble où la matière raconte les usages et les échanges."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredCollection.map((item) => (
            <ObjectCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      {currentExhibition ? (
        <section className="content-grid py-16">
          <SectionHeading
            eyebrow="Exposition du moment"
            title={currentExhibition.title}
            description={currentExhibition.excerpt}
          />
          <div className="mt-10">
            <ExhibitionCard item={currentExhibition} />
          </div>
        </section>
      ) : null}

      <section className="content-grid py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Préparer sa visite"
              title="Informations pratiques en un regard"
              description="Horaires, accès, durée de visite et services sur place: l'essentiel pour organiser votre venue."
            />
            <div className="mt-8 space-y-4">
              {quickVisitFacts.map((fact) => (
                <div
                  key={fact}
                  className="rounded-[1.5rem] border border-faience/10 bg-white px-5 py-4 text-sm text-ink/75 shadow-card"
                >
                  {fact}
                </div>
              ))}
            </div>
            <Link
              href="/visiter"
              className="mt-6 inline-flex rounded-full border border-faience/15 px-5 py-3 text-sm font-semibold text-faience transition hover:bg-faience hover:text-white"
            >
              Voir toutes les informations
            </Link>
          </div>

          <div>
            <SectionHeading
              eyebrow="Agenda"
              title="Rendez-vous à venir"
              description="Des ateliers, visites guidées et rencontres pour prolonger l'expérience du musée."
            />
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard key={event.slug} item={event} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Galerie visuelle"
          title="Regards sur la matière"
          description="Une sélection d'images pour traduire la douceur des émaux, la présence des décors et la lumière du lieu."
          align="center"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {homeGallery.map((image, index) => (
            <figure
              key={`${image.src}-${index}`}
              className={`relative overflow-hidden rounded-[1.75rem] border border-faience/10 shadow-card ${
                index === 1 ? "md:row-span-2 md:aspect-auto" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="content-grid py-16">
        <div className="grid gap-8 rounded-[2rem] border border-faience/10 bg-white p-8 shadow-card lg:grid-cols-[0.9fr,1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Newsletter"
              title="Recevoir la lettre du musée"
              description="Expositions, ateliers, nouvelles acquisitions et rendez-vous à venir dans votre boîte mail."
            />
          </div>
          <NewsletterForm />
        </div>
      </section>

      <QuoteBlock
        quote="La faïence n'est pas seulement un objet précieux: elle est le récit d'un geste, d'une table, d'un intérieur et d'un territoire."
        author="Claire Heller"
        role="Directrice du musée"
      />
    </>
  );
}
