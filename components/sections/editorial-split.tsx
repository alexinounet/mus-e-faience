import Image from "next/image";

import type { ImageAsset } from "@/lib/types";

type EditorialSplitProps = {
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  image: ImageAsset;
  reverse?: boolean;
};

export function EditorialSplit({
  eyebrow,
  title,
  paragraphs,
  image,
  reverse = false,
}: EditorialSplitProps) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
      <div className={reverse ? "lg:order-2" : undefined}>
        {eyebrow ? (
          <p className="text-xs uppercase tracking-[0.3em] text-faience/80">{eyebrow}</p>
        ) : null}
        <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
          {title}
        </h2>
        <div className="mt-6 space-y-4 text-base leading-7 text-ink/72">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-faience/10 bg-sand ${
          reverse ? "lg:order-1" : undefined
        }`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 40vw, 100vw"
        />
      </div>
    </section>
  );
}
