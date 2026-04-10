import Image from "next/image";
import Link from "next/link";

import type { EventItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type EventCardProps = {
  item: EventItem;
};

export function EventCard({ item }: EventCardProps) {
  const href = item.registrationMode === "ticketing" ? "/billetterie" : "/contact";
  const label = item.registrationMode === "ticketing" ? "Réserver" : "S'inscrire";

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
        <div className="text-xs uppercase tracking-[0.24em] text-faience/80">
          {item.audience} • {formatDate(item.date)}
        </div>
        <div>
          <h3 className="font-display text-2xl text-ink">{item.title}</h3>
          <p className="mt-3 text-sm leading-7 text-ink/70">{item.summary}</p>
        </div>
        <div className="grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
          <p>Durée: {item.duration}</p>
          <p>Capacité: {item.capacity} pers.</p>
          <p>Tarif: {item.price}</p>
          <p>Lieu: {item.location}</p>
        </div>
        <Link
          href={href}
          className="inline-flex rounded-full border border-faience/15 px-4 py-2 text-sm font-semibold text-faience transition hover:bg-faience hover:text-white"
        >
          {label}
        </Link>
      </div>
    </article>
  );
}
