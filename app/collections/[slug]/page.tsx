import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ObjectCard } from "@/components/sections/object-card";
import { collectionItems } from "@/data/collections";
import { createMetadata } from "@/lib/metadata";

type CollectionDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return collectionItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = collectionItems.find((collectionItem) => collectionItem.slug === slug);
  if (!item) {
    return createMetadata("Collections", "Œuvre introuvable.", "/collections");
  }

  return createMetadata(item.title, item.summary, `/collections/${item.slug}`);
}

export default async function CollectionDetailPage({ params }: CollectionDetailPageProps) {
  const { slug } = await params;
  const item = collectionItems.find((collectionItem) => collectionItem.slug === slug);

  if (!item) {
    notFound();
  }

  const relatedItems = collectionItems
    .filter(
      (collectionItem) =>
        collectionItem.slug !== item.slug && collectionItem.category === item.category,
    )
    .slice(0, 3);

  return (
    <div className="content-grid py-16">
      <Link href="/collections" className="text-sm text-faience">
        ← Retour aux collections
      </Link>

      <section className="mt-8 grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-start">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-faience/10 bg-white shadow-card">
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 48vw, 100vw"
          />
        </div>

        <div className="rounded-[2rem] border border-faience/10 bg-white p-8 shadow-card">
          <p className="text-xs uppercase tracking-[0.3em] text-faience/80">{item.category}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-ink">{item.title}</h1>
          <p className="mt-6 text-base leading-8 text-ink/75">{item.summary}</p>

          <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-ivory p-4">
              <dt className="font-semibold text-ink">Période</dt>
              <dd className="mt-1 text-ink/70">{item.period}</dd>
            </div>
            <div className="rounded-2xl bg-ivory p-4">
              <dt className="font-semibold text-ink">Origine</dt>
              <dd className="mt-1 text-ink/70">{item.origin}</dd>
            </div>
            <div className="rounded-2xl bg-ivory p-4">
              <dt className="font-semibold text-ink">Matériau</dt>
              <dd className="mt-1 text-ink/70">{item.material}</dd>
            </div>
            <div className="rounded-2xl bg-ivory p-4">
              <dt className="font-semibold text-ink">Dimensions</dt>
              <dd className="mt-1 text-ink/70">{item.dimensions}</dd>
            </div>
          </dl>

          <div className="mt-8 space-y-4 text-base leading-8 text-ink/75">
            {item.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-faience/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-faience/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {relatedItems.length ? (
        <section className="mt-16">
          <h2 className="font-display text-4xl text-ink">Dans la même catégorie</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedItems.map((relatedItem) => (
              <ObjectCard key={relatedItem.slug} item={relatedItem} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
