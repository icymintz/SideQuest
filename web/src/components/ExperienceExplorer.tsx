"use client";

import { useMemo, useState } from "react";
import type { Experience } from "@/data/experiences";
import ExperienceCard from "@/components/ExperienceCard";

type Props = {
  city: string;
  experiences: Experience[];
  fallbackImage: string;
};

export default function ExperienceExplorer({ city, experiences, fallbackImage }: Props) {
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(experiences.map((item) => item.category)))],
    [experiences]
  );
  const filtered = category === "All"
    ? experiences
    : experiences.filter((experience) => experience.category === category);

  return (
    <section className="mt-20" aria-labelledby="experiences-title">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--destination-accent)]">
            FIND YOUR SIDE QUEST
          </p>
          <h2 id="experiences-title" className="font-serif text-3xl tracking-tight sm:text-4xl">
            Experiences worth discovering
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
            A few places to get started in {city}. Browse categories, then explore a place on the map.
          </p>
        </div>
        <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]">
          {filtered.length} {filtered.length === 1 ? "place" : "places"}
        </span>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter experiences by category">
        {categories.map((item) => {
          const selected = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={selected}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--destination-accent)] ${
                selected
                  ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--destination-accent)] hover:text-[var(--foreground)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {filtered.map((experience, index) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            city={city}
            fallbackImage={fallbackImage}
            index={index}
          />
        ))}
      </div>

      <p className="mt-5 text-xs leading-5 text-[var(--muted)]">
        Each card shows a photograph of its featured place, sourced from Wikimedia Commons. Check current opening times, prices, and visitor rules before visiting.
      </p>
    </section>
  );
}
