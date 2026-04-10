import Image from "next/image";
import Link from "next/link";

import type { NewsPost } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type NewsCardProps = {
  item: NewsPost;
};

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-faience/10 bg-white shadow-card">
      <div className="relative aspect-[4/3]">
        <Image
          src={item.coverImage.src}
          alt={item.coverImage.alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 30vw, 100vw"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.24em] text-faience/80">
          <span>{item.category}</span>
          <span>{formatDate(item.publishedAt)}</span>
        </div>
        <div>
          <h3 className="font-display text-2xl text-ink">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-ink/70">{item.excerpt}</p>
        </div>
        <Link
          href={`/actualites/${item.slug}`}
          className="inline-flex rounded-full border border-faience/15 px-4 py-2 text-sm font-semibold text-faience transition hover:bg-faience hover:text-white"
        >
          Lire l&rsquo;article
        </Link>
      </div>
    </article>
  );
}
