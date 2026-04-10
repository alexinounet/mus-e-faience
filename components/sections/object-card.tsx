import Image from "next/image";
import Link from "next/link";

import type { CollectionItem } from "@/lib/types";

type ObjectCardProps = {
  item: CollectionItem;
};

export function ObjectCard({ item }: ObjectCardProps) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-faience/10 bg-white shadow-card">
      <div className="relative aspect-[4/3]">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.24em] text-faience/80">
          <span>{item.category}</span>
          <span>•</span>
          <span>{item.period}</span>
        </div>
        <div>
          <h3 className="font-display text-2xl text-ink">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-ink/70">{item.summary}</p>
        </div>
        <Link
          href={`/collections/${item.slug}`}
          className="inline-flex rounded-full border border-faience/15 px-4 py-2 text-sm font-semibold text-faience transition hover:bg-faience hover:text-white"
        >
          Voir l&rsquo;œuvre
        </Link>
      </div>
    </article>
  );
}
