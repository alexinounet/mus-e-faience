import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { newsPosts } from "@/data/news";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";

type NewsDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return newsPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = newsPosts.find((newsItem) => newsItem.slug === slug);
  if (!post) {
    return createMetadata("Actualités", "Article introuvable.", "/actualites");
  }

  return createMetadata(post.title, post.excerpt, `/actualites/${post.slug}`);
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const post = newsPosts.find((newsItem) => newsItem.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="content-grid py-16">
      <Link href="/actualites" className="text-sm text-faience">
        ← Retour aux actualités
      </Link>

      <article className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[2rem] border border-faience/10 bg-white shadow-card">
        <div className="relative aspect-[16/8]">
          <Image
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 80vw, 100vw"
          />
        </div>
        <div className="p-8 lg:p-12">
          <p className="text-xs uppercase tracking-[0.3em] text-faience/80">{post.category}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-ink">{post.title}</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.24em] text-ink/60">
            {formatDate(post.publishedAt)}
          </p>
          <p className="mt-6 text-lg leading-8 text-ink/75">{post.excerpt}</p>

          <div className="rich-content mt-10">
            {post.body.map((section) => (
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

          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-faience/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-faience/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
