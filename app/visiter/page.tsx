import Link from "next/link";

import { FaqAccordion } from "@/components/sections/faq-accordion";
import { InfoCardGrid } from "@/components/sections/info-card-grid";
import { MapEmbed } from "@/components/sections/map-embed";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqItems, siteSettings, ticketTypes } from "@/data/site";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";
import { euro } from "@/lib/utils";

export const metadata = createMetadata(
  "Visiter",
  "Horaires, tarifs, accès, FAQ et services pour préparer votre visite au musée.",
  "/visiter",
);

const hours = [
  { title: "Mardi - Vendredi", description: "10 h - 18 h" },
  { title: "Samedi - Dimanche", description: "10 h - 19 h" },
  { title: "Lundi", description: "Fermé" },
  { title: "Jours fériés", description: "Ouverture maintenue selon programmation" },
];

const accessCards = [
  {
    title: "Tram et bus",
    description:
      "Tram D, arrêt Poteries, puis 7 minutes à pied. Bus 70 et C6 à proximité immédiate.",
  },
  {
    title: "Voiture et parking",
    description:
      "Un parking gratuit de 60 places est accessible derrière le bâtiment, avec emplacements PMR réservés.",
  },
  {
    title: "Accessibilité PMR",
    description:
      "Ascenseur, prêt de fauteuil roulant sur réservation, sanitaires adaptés et parcours sans ressaut.",
  },
  {
    title: "Services sur place",
    description:
      "Vestiaire libre, librairie-boutique, point d'eau, espace famille et coin lecture dans le hall.",
  },
];

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visiter"
        title="Préparer sa venue sereinement"
        description="Horaires, tarifs, accès, services et réponses aux questions fréquentes pour organiser votre visite dans les meilleures conditions."
        image={images.tramPoteries}
        compact
      />

      <section className="content-grid py-16">
        <div className="grid gap-10 lg:grid-cols-[0.85fr,1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Horaires"
              title="Ouverture du musée"
              description="Dernière entrée 45 minutes avant la fermeture. Les ateliers peuvent prolonger l'ouverture sur réservation."
            />
            <div className="mt-8 grid gap-4">
              {hours.map((hour) => (
                <div
                  key={hour.title}
                  className="rounded-[1.5rem] border border-faience/10 bg-white p-5 shadow-card"
                >
                  <p className="font-semibold text-ink">{hour.title}</p>
                  <p className="mt-2 text-sm text-ink/70">{hour.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Tarifs"
              title="Une billetterie simple"
              description="Billets en ligne ou sur place, avec gratuités et réductions sur présentation d'un justificatif."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {ticketTypes.map((ticketType) => (
                <div
                  key={ticketType.id}
                  className="rounded-[1.5rem] border border-faience/10 bg-white p-5 shadow-card"
                >
                  <p className="font-display text-2xl text-ink">{ticketType.label}</p>
                  <p className="mt-3 text-3xl text-faience">{euro(ticketType.price)}</p>
                  <p className="mt-3 text-sm leading-7 text-ink/70">{ticketType.description}</p>
                </div>
              ))}
            </div>
            <Link
              href="/billetterie"
              className="mt-6 inline-flex rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta/90"
            >
              Accéder à la billetterie
            </Link>
          </div>
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Accès & services"
          title="Venir au musée"
          description={`${siteSettings.address}, ${siteSettings.postalCode} ${siteSettings.city}. Durée conseillée de visite: 1 h 15 à 1 h 45.`}
        />
        <div className="mt-10">
          <InfoCardGrid items={accessCards} columns={4} />
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Plan"
          title="Carte et repères"
          description="Le musée se situe à l'ouest de Strasbourg, à proximité du tram et des axes de circulation principaux."
        />
        <div className="mt-10">
          <MapEmbed />
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions fréquentes"
          description="Quelques réponses rapides pour préparer la visite, en famille, en groupe ou en autonomie."
        />
        <div className="mt-10">
          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </>
  );
}
