import Link from "next/link";

import { NewsletterForm } from "@/components/forms/newsletter-form";
import { EventCard } from "@/components/sections/event-card";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { eventItems } from "@/data/events";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

export const metadata = createMetadata(
  "Ateliers et événements",
  "Découvrez les ateliers enfants, adultes, scolaires, visites guidées et conférences proposés par le musée.",
  "/ateliers-evenements",
);

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Ateliers & événements"
        title="Une programmation pensée pour apprendre, pratiquer et regarder autrement"
        description="Ateliers de modelage, tournage, visites guidées, rencontres et formats scolaires prolongent la visite par l'expérience."
        image={images.potteryWorkshop}
        compact
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Programmation"
          title="Rendez-vous à venir"
          description="Une grille d'événements lisible, pensée pour des inscriptions rapides et une médiation adaptée à chaque public."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {eventItems.map((item) => (
            <EventCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="content-grid py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr,1fr] lg:items-start">
          <div className="rounded-[2rem] border border-faience/10 bg-white p-8 shadow-card">
            <SectionHeading
              eyebrow="Calendrier"
              title="Repères par date"
              description="Une vue synthétique des prochaines sessions proposées par le musée."
            />
            <div className="mt-8 space-y-4">
              {eventItems.map((item) => (
                <div
                  key={item.slug}
                  className="grid gap-2 rounded-[1.5rem] border border-faience/10 bg-ivory p-4 sm:grid-cols-[140px,1fr,auto]"
                >
                  <p className="text-sm font-semibold text-faience">{formatDate(item.date)}</p>
                  <div>
                    <p className="font-semibold text-ink">{item.title}</p>
                    <p className="text-sm text-ink/70">
                      {item.audience} • {item.location}
                    </p>
                  </div>
                  <p className="text-sm text-ink/70">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-faience/10 bg-ink p-8 text-white shadow-card">
            <SectionHeading
              eyebrow="Inscription"
              title="Recevoir l'ouverture des réservations"
              description="Certaines rencontres se réservent via la billetterie, d'autres par contact direct avec l'équipe des publics."
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/billetterie"
                className="rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition hover:bg-terracotta/90"
              >
                Réserver un atelier
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contacter le service des publics
              </Link>
            </div>
            <div className="mt-8">
              <NewsletterForm variant="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
