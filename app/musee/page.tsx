import { EditorialSplit } from "@/components/sections/editorial-split";
import { InfoCardGrid } from "@/components/sections/info-card-grid";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteBlock } from "@/components/sections/quote-block";
import { SectionHeading } from "@/components/sections/section-heading";
import { Timeline } from "@/components/sections/timeline";
import { localContextImage, museumEditorialImage, museumTimeline, museumValues, teamMembers } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Le musée",
  "Histoire, mission, équipe et vision du Musée International de la Faïence.",
  "/musee",
);

export default function MuseumPage() {
  return (
    <>
      <PageHero
        eyebrow="Le musée"
        title="Un musée pour lire la faïence comme patrimoine culturel"
        description="Entre histoire régionale, arts décoratifs et médiation contemporaine, le musée explore les formes, les techniques et les usages de la céramique."
        image={museumEditorialImage}
        compact
      />

      <EditorialSplit
        eyebrow="Histoire"
        title="Un récit construit à partir d'objets, d'ateliers et de transmissions"
        paragraphs={[
          "Le musée s'est constitué à partir d'un double désir: préserver des pièces fragiles et raconter la vitalité d'un savoir-faire qui a façonné les intérieurs, les services de table et l'imaginaire décoratif de toute une région.",
          "Sa programmation lie enquête historique, lecture sensible des formes et ouverture aux gestes contemporains, pour faire du patrimoine un espace vivant.",
        ]}
        image={localContextImage}
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Mission & vision"
          title="Conserver, transmettre, ouvrir"
          description="Le musée défend un patrimoine accessible, documenté et généreux, où la visite devient une expérience de connaissance autant que d'émotion."
        />
        <div className="mt-10">
          <InfoCardGrid items={museumValues} columns={4} />
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Chronologie"
          title="Quelques repères"
          description="Du premier noyau de collection à la programmation actuelle, le projet s'est construit par strates successives."
        />
        <div className="mt-10">
          <Timeline items={museumTimeline} />
        </div>
      </section>

      <EditorialSplit
        eyebrow="Pourquoi la faïence ?"
        title="Un art important parce qu'il touche à la fois le quotidien et la représentation"
        paragraphs={[
          "La faïence est un art de surface, de couleur et d'usage. Elle accompagne les repas, structure les décors intérieurs, équipe les pharmacies et se glisse dans les gestes du quotidien.",
          "Parce qu'elle est à la croisée de l'artisanat, de l'industrie, du commerce et des goûts sociaux, elle raconte une histoire complète des sociétés qui l'ont produite et désirée.",
        ]}
        image={museumEditorialImage}
        reverse
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Équipe"
          title="Une direction et des métiers engagés"
          description="Les équipes du musée réunissent conservation, médiation, régie des œuvres et accompagnement des publics."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card"
            >
              <h3 className="font-display text-2xl text-ink">{member.name}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-faience/80">
                {member.role}
              </p>
              <p className="mt-4 text-sm leading-7 text-ink/70">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <QuoteBlock
        quote="Préserver une œuvre, c'est aussi préserver les conditions de sa compréhension future."
        author="Julien Pfeiffer"
        role="Responsable des collections"
      />
    </>
  );
}
