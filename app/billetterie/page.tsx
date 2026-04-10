import { TicketingFlow } from "@/components/forms/ticketing-flow";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Billetterie",
  "Réservez votre visite au Musée International de la Faïence avec un tunnel simple et fonctionnel.",
  "/billetterie",
);

export default function TicketingPage() {
  return (
    <>
      <PageHero
        eyebrow="Billetterie"
        title="Réserver sa visite"
        description="Choisissez votre date, votre tarif et recevez une confirmation immédiate dans ce tunnel de réservation simulé."
        image={images.heroRohan}
        compact
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Commande"
          title="Un parcours clair jusqu'à la confirmation"
          description="La réservation fonctionne localement, sans backend transactionnel, mais avec validation et génération d'une référence lisible."
        />
        <div className="mt-10">
          <TicketingFlow />
        </div>
      </section>
    </>
  );
}
