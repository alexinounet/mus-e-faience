import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { exhibitionItems } from "@/data/exhibitions";
import { createMetadata } from "@/lib/metadata";
import { formatDateRange } from "@/lib/utils";

type ExhibitionDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return exhibitionItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: ExhibitionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = exhibitionItems.find((exhibition) => exhibition.slug === slug);
  if (!item) {
    return createMetadata("Expositions", "Exposition introuvable.", "/expositions");
  }

  return createMetadata(item.title, item.excerpt, `/expositions/${item.slug}`);
}

export default async function ExhibitionDetailPage({
  params,
}: ExhibitionDetailPageProps) {
  const { slug } = await params;
  const item = exhibitionItems.find((exhibition) => exhibition.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="content-grid py-16">
      <Link href="/expositions" className="text-sm text-faience">
        ← Retour aux expositions
      </Link>

      <section className="mt-8 grid gap-10 lg:grid-cols-[1.05fr,0.95fr]">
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
          <p className="text-xs uppercase tracking-[0.3em] text-faience/80">{item.location}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-ink">{item.title}</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-ink/60">
            {formatDateRange(item.startDate, item.endDate)}
          </p>
          <p className="mt-6 text-base leading-8 text-ink/75">{item.excerpt}</p>

          <div className="mt-8 rounded-[1.5rem] bg-sand/50 p-5">
            <p className="font-semibold text-ink">À retenir</p>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-ink/75">
              {item.highlights.map((highlight) => (
                <li key={highlight}>• {highlight}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <article className="mx-auto mt-16 max-w-4xl rounded-[2rem] border border-faience/10 bg-white p-8 shadow-card">
        <div className="rich-content">
          {item.body.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
