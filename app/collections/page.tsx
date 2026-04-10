import { CollectionFilters } from "@/components/sections/collection-filters";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { collectionCategories, collectionItems } from "@/data/collections";
import { images } from "@/data/images";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata(
  "Collections",
  "Explorez les collections permanentes du musée, leurs catégories et les pièces emblématiques.",
  "/collections",
);

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Collections permanentes"
        title="De la table au décor, un parcours à travers les formes de la faïence"
        description="Le parcours rassemble objets du quotidien, pièces d'apparat, carreaux et créations modernes dans une lecture transversale des usages et des techniques."
        image={images.faiencePlate}
        compact
      />

      <section className="content-grid py-16">
        <SectionHeading
          eyebrow="Explorer"
          title="Filtrer par catégorie, période ou motif"
          description="Chaque fiche d'œuvre a été pensée pour être facilement enrichie, documentée et réutilisée dans un futur back-office ou CMS."
        />
        <div className="mt-10">
          <CollectionFilters categories={collectionCategories} items={collectionItems} />
        </div>
      </section>
    </>
  );
}
