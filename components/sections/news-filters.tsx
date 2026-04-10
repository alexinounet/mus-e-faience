"use client";

import { useDeferredValue, useState } from "react";

import { NewsCard } from "@/components/sections/news-card";
import type { NewsPost } from "@/lib/types";

type NewsFiltersProps = {
  categories: string[];
  items: NewsPost[];
};

export function NewsFilters({ categories, items }: NewsFiltersProps) {
  const [activeCategory, setActiveCategory] = useState("Toutes");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === "Toutes" ? true : item.category === activeCategory;
    const haystack = `${item.title} ${item.excerpt} ${item.tags.join(" ")}`.toLowerCase();
    const matchesQuery = haystack.includes(deferredQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <div className="rounded-[1.75rem] border border-faience/10 bg-white p-6 shadow-card">
        <div className="grid gap-4 lg:grid-cols-[1fr,auto] lg:items-center">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-ink">Filtrer les actualités</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Exposition, restauration, partenariat..."
              className="w-full rounded-2xl border border-faience/15 bg-ivory px-4 py-3 text-sm text-ink outline-none transition focus:border-faience"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {["Toutes", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? "rounded-full bg-faience px-4 py-2 text-sm font-semibold text-white"
                    : "rounded-full border border-faience/15 px-4 py-2 text-sm font-semibold text-faience"
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <NewsCard key={item.slug} item={item} />
        ))}
      </div>
    </div>
  );
}
