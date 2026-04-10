import { ExhibitionCard } from "@/components/sections/exhibition-card";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { exhibitionItems } from "@/data/exhibitions";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Expositions",
  "Découvrez l'exposition en cours, les expositions à venir et les archives du musée.",
  "/expositions",
);

export default function ExhibitionsPage() {
  const ongoing = exhibitionItems.filter((item) => item.status === "ongoing");
  const upcoming = exhibitionItems.filter((item) => item.status === "upcoming");
  const archived = exhibitionItems.filter((item) => item.status === "past");

  return (
    <>
      <PageHero
        eyebrow="Expositions"
        title="Une programmation éditoriale entre patrimoine, techniques et regards contemporains"
        description="Le musée organise chaque saison des expositions pensées comme des récits: exigeants, accessibles et généreux dans leur mise en scène."
        image={images.galleryVisitors}
        compact
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="En cours"
          title="À voir maintenant"
          description="Une lecture sensible et documentée des collections et des prêts temporaires."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {ongoing.map((item) => (
            <ExhibitionCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="À venir"
          title="Les prochaines saisons"
          description="Des expositions à préparer dès maintenant, avec réservation conseillée à l'ouverture."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {upcoming.map((item) => (
            <ExhibitionCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Archives"
          title="Mémoire des expositions passées"
          description="Une trace éditoriale des précédents cycles d'exposition."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {archived.map((item) => (
            <ExhibitionCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </>
  );
}
