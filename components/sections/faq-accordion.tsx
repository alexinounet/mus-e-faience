import type { FaqItem } from "@/lib/types";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details
          key={item.question}
          className="group rounded-[1.5rem] border border-faience/10 bg-white p-5 shadow-card"
        >
          <summary className="cursor-pointer list-none font-semibold text-ink">
            <span className="flex items-center justify-between gap-4">
              {item.question}
              <span className="text-xl text-faience transition group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-4 text-sm leading-7 text-ink/70">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
