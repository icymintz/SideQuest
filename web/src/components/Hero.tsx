
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

// Available destinations
const destinations = [
  {
    name: "Tokyo",
    country: "Japan",
    slug: "tokyo",
    aliases: [],
  },
  {
    name: "Barcelona",
    country: "Spain",
    slug: "barcelona",
    aliases: [],
  },
  {
    name: "Seoul",
    country: "South Korea",
    slug: "seoul",
    aliases: [],
  },
  {
    name: "Los Angeles",
    country: "United States",
    slug: "los-angeles",
    aliases: ["la", "l.a."],
  },
];

// Normalize search text
function normalizeCity(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, " ");
}

export default function Hero() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const router = useRouter();

  // Find destinations matching user input
  const query = normalizeCity(city);

  const suggestions = query
    ? destinations.filter((destination) => {
        const fullName = normalizeCity(
          `${destination.name} ${destination.country}`
        );

        const matchesName = fullName.includes(query);

        const matchesAlias = destination.aliases.some(
          (alias) => normalizeCity(alias).includes(query)
        );

        return matchesName || matchesAlias;
      })
    : [];

  // Handle search submission
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanCity = city.trim();
    if (!cleanCity) return;

    const normalized = normalizeCity(cleanCity);

    const destination = destinations.find(
      (destination) =>
        normalizeCity(destination.name) === normalized ||
        destination.aliases.some(
          (alias) => normalizeCity(alias) === normalized
        )
    );

    if (destination) {
      router.push(`/destinations/${destination.slug}`);
    } else {
      setSearchedCity(cleanCity);
    }
  }

  return (
    <section
      className="sq-ev-hero"
      aria-labelledby="sq-hero-heading"
    >
      <div className="sq-ev-hero-photo" aria-hidden="true" />
      <div className="sq-ev-hero-fade" aria-hidden="true" />

      <div className="sq-ev-hero-content">
        <p className="sq-ev-kicker">
          <span
            className="sq-ev-kicker-dot"
            aria-hidden="true"
          />
          YOUR NEXT ADVENTURE STARTS HERE
        </p>

        <h1
          className="sq-ev-heading"
          id="sq-hero-heading"
        >
          Go somewhere <em>new.</em>
        </h1>

        <p className="sq-ev-description">
          Discover unique and popular places, plan your next
          adventure, and find the best experiences for your journey.
        </p>

        {/* Search bar */}
        <form
          className="sq-ev-search"
          onSubmit={handleSearch}
          role="search"
        >
          <svg
            aria-hidden="true"
            className="sq-ev-search-icon"
            viewBox="0 0 24 24"
            width="23"
            height="23"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="10.8" cy="10.8" r="7.4" />
            <path d="m16.4 16.4 4.5 4.5" />
          </svg>

          <input
            type="search"
            aria-label="Search a city or destination"
            placeholder="Search a city, country, or destination..."
            value={city}
            onChange={(event) => {
              setCity(event.target.value);
              setSearchedCity("");
            }}
            className="sq-ev-search-input"
            autoComplete="off"
          />

          <button
            type="submit"
            className="sq-ev-search-button"
          >
            Search <span aria-hidden="true">↗</span>
          </button>
        </form>

        {/* Autocomplete suggestions */}
        {suggestions.length > 0 && (
          <div
            className="relative z-30 mt-2 w-full max-w-[620px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-xl"
            aria-label="Matching destinations"
          >
            {suggestions.map((destination) => (
              <button
                key={destination.slug}
                type="button"
                onClick={() =>
                  router.push(
                    `/destinations/${destination.slug}`
                  )
                }
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-[var(--surface-secondary)] focus-visible:bg-[var(--surface-secondary)]"
              >
                <span className="font-medium text-[var(--foreground)]">
                  {destination.name}
                </span>

                <span className="text-sm text-[var(--muted)]">
                  {destination.country} ↗
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Search feedback */}
        {searchedCity && (
          <p
            className="sq-ev-search-feedback"
            role="status"
            aria-live="polite"
          >
            Explore <strong>{searchedCity}</strong> —
            destination search results are coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
