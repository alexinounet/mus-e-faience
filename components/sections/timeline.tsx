import type { TimelineItem } from "@/lib/types";

type TimelineProps = {
  items: TimelineItem[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="grid gap-6">
      {items.map((item) => (
        <div
          key={`${item.year}-${item.title}`}
          className="grid gap-4 rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card sm:grid-cols-[120px,1fr]"
        >
          <div className="font-display text-3xl text-faience">{item.year}</div>
          <div>
            <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink/70">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
