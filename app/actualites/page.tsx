import { NewsFilters } from "@/components/sections/news-filters";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { images } from "@/data/images";
import { newsCategories, newsPosts } from "@/data/news";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Actualités",
  "Le journal du musée: expositions, médiation, conservation et vie de l'institution.",
  "/actualites",
);

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Actualités"
        title="Le journal du musée"
        description="Retrouvez les nouvelles expositions, les coulisses des collections, les chantiers de restauration et la programmation de médiation."
        image={images.galleryVisitors}
        compact
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="À la une"
          title="Articles, annonces et récits de coulisses"
          description="Une structure de blog simple et durable, pensée pour accueillir de futurs contenus sans refonte."
        />
        <div className="mt-10">
          <NewsFilters categories={newsCategories} items={newsPosts} />
        </div>
      </section>
    </>
  );
}
