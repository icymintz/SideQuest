
"use client";

import { useMemo, useState } from "react";
import type { Experience } from "@/data/experiences";
import ExperienceCard from "@/components/ExperienceCard";

type Props = {
  city: string;
  experiences: Experience[];
  fallbackImage: string;
};

type BudgetTier = "Free" | "$" | "$$" | "$$$";

type SortOrder =
  | "default"
  | "low-to-high"
  | "high-to-low";

const budgetOptions: BudgetTier[] = [
  "Free",
  "$",
  "$$",
  "$$$",
];

// Numerical values used to compare budget tiers
const budgetRank: Record<BudgetTier, number> = {
  Free: 0,
  $: 1,
  $$: 2,
  $$$: 3,
};

export default function ExperienceExplorer({
  city,
  experiences,
  fallbackImage,
}: Props) {
  // Selected filters and sorting
  const [category, setCategory] = useState("All");

  const [budget, setBudget] =
    useState<"All" | BudgetTier>("All");

  const [sortOrder, setSortOrder] =
    useState<SortOrder>("default");

  // Generate category buttons from experience data
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(
          experiences.map((item) => item.category)
        )
      ),
    ],
    [experiences]
  );

  // Enable budget tools only where budget data exists
  const hasBudgetData = experiences.some(
    (experience) =>
      experience.testBudget !== undefined
  );

  // Apply filters and then sorting
  const filtered = useMemo(() => {
    // Step 1: Filter by category and budget
    const matches = experiences.filter((experience) => {
      const matchesCategory =
        category === "All" ||
        experience.category === category;

      const matchesBudget =
        budget === "All" ||
        experience.testBudget === budget;

      return matchesCategory && matchesBudget;
    });

    // Step 2: Keep original order if no sorting selected
    if (sortOrder === "default") {
      return matches;
    }

    // Step 3: Sort by sample budget tier
    return matches.sort((a, b) => {
      const aBudget = a.testBudget;
      const bBudget = b.testBudget;

      // Experiences without budget data go last
      if (!aBudget && !bBudget) return 0;
      if (!aBudget) return 1;
      if (!bBudget) return -1;

      const difference =
        budgetRank[aBudget] - budgetRank[bBudget];

      if (sortOrder === "low-to-high") {
        return difference;
      }

      return -difference;
    });
  }, [experiences, category, budget, sortOrder]);

  // Reset everything to default
  function clearFilters() {
    setCategory("All");
    setBudget("All");
    setSortOrder("default");
  }

  const hasActiveControls =
    category !== "All" ||
    budget !== "All" ||
    sortOrder !== "default";

  return (
    <section
      className="mt-20"
      aria-labelledby="experiences-title"
    >
      {/* SECTION HEADING */}
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--destination-accent)]">
            FIND YOUR SIDE QUEST
          </p>

          <h2
            id="experiences-title"
            className="font-serif text-3xl tracking-tight sm:text-4xl"
          >
            Experiences worth discovering
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
            A few places to get started in {city}.
            Explore categories and discover experiences
            that match your interests.
          </p>
        </div>

        {/* RESULT COUNT */}
        <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]">
          {filtered.length}{" "}
          {filtered.length === 1 ? "place" : "places"}
        </span>
      </div>

      {/* CATEGORY FILTERS */}
      <div className="mt-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
          Categories
        </p>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter experiences by category"
        >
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
      </div>

      {/* BUDGET FILTERS */}
      {hasBudgetData && (
        <div className="mt-7">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]">
            Budget (Demo)
          </p>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter experiences by sample budget"
          >
            {(["All", ...budgetOptions] as const).map(
              (item) => {
                const selected = budget === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBudget(item)}
                    aria-pressed={selected}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--destination-accent)] ${
                      selected
                        ? "border-[var(--destination-accent)] bg-[var(--destination-accent)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--destination-accent)]"
                    }`}
                  >
                    {item === "All"
                      ? "All budgets"
                      : item}
                  </button>
                );
              }
            )}
          </div>

          <p className="mt-3 text-xs text-[var(--muted)]">
            Demo only: budget tiers are test values,
            not verified prices.
          </p>
        </div>
      )}

      {/* NEW: PRICE SORTING */}
      {hasBudgetData && (
        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <label
              htmlFor="price-sort"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-[var(--muted)]"
            >
              Sort by budget (Demo)
            </label>

            <select
              id="price-sort"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(
                  event.target.value as SortOrder
                )
              }
              className="min-w-[230px] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-colors focus:border-[var(--destination-accent)]"
            >
              <option value="default">
                Default order
              </option>

              <option value="low-to-high">
                Price: Low to High ↑
              </option>

              <option value="high-to-low">
                Price: High to Low ↓
              </option>
            </select>
          </div>
        </div>
      )}

      {/* CLEAR FILTERS */}
      {hasActiveControls && (
        <div className="mt-5">
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm font-medium text-[var(--destination-accent)] underline underline-offset-4 hover:opacity-75"
          >
            Clear filters and sorting
          </button>
        </div>
      )}

      {/* EXPERIENCE CARDS */}
      {filtered.length > 0 ? (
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
      ) : (
        <div className="mt-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center">
          <h3 className="font-serif text-2xl text-[var(--foreground)]">
            No matching experiences
          </h3>

          <p className="mt-2 text-sm text-[var(--muted)]">
            Try changing your category or budget filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-[var(--foreground)] px-5 py-2.5 text-sm font-medium text-[var(--background)]"
          >
            Show all experiences
          </button>
        </div>
      )}

      {/* FOOTER NOTICE */}
      <p className="mt-5 text-xs leading-5 text-[var(--muted)]">
        Featured places have individual photos when available.
        Check each location for current opening times,
        prices, and visitor rules before visiting.
      </p>
    </section>
  );
}
