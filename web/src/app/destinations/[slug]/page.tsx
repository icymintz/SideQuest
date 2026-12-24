
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import styles from "./destination.module.css";
import ExperienceExplorer from "@/components/ExperienceExplorer";
import { experiencesByCity } from "@/data/experiences";

// Keep this setting for Next.js 16 Instant Navigation.
export const instant = false;

// All available destinations
const destinations = {
  tokyo: {
    city: "Tokyo",
    country: "Japan",
    tagline: "Where tradition meets tomorrow.",
    description:
      "Explore neon-lit neighborhoods, hidden alleyways, incredible food, and centuries of culture.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1800&q=85",
    accent: {
      light: "#A13F60",
      dark: "#F2A7C1",
    },
    categories: [
      "Hidden Gems",
      "Food & Cafés",
      "Culture",
      "Nightlife",
    ],
  },

  barcelona: {
    city: "Barcelona",
    country: "Spain",
    tagline: "A city made for exploring.",
    description:
      "Discover unforgettable architecture, Mediterranean beaches, local food, and lively streets.",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1800&q=85",
    accent: {
      light: "#94602B",
      dark: "#E9BD79",
    },
    categories: [
      "Hidden Gems",
      "Food & Cafés",
      "Architecture",
      "Nightlife",
    ],
  },

  seoul: {
    city: "Seoul",
    country: "South Korea",
    tagline: "Every street has a story.",
    description:
      "Find creative neighborhoods, late-night cafés, local markets, and unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1727932160819-1e50d03cc8aa?auto=format&fit=crop&w=1800&q=85",
    accent: {
      light: "#5158A4",
      dark: "#AAB5F7",
    },
    categories: [
      "Hidden Gems",
      "Food & Cafés",
      "Shopping",
      "Nightlife",
    ],
  },

  // NEW: Los Angeles — our first MVP testing city
  "los-angeles": {
    city: "Los Angeles",
    country: "United States",
    tagline: "Every neighborhood has a new adventure.",
    description:
      "Discover scenic viewpoints, neighborhood food spots, coastal adventures, and the creative culture that makes Los Angeles unique.",
    image:
      "https://images.unsplash.com/photo-1669643829611-86d8b332fc34?auto=format&fit=crop&w=1800&q=85",
    accent: {
      light: "#2E7D5B",
      dark: "#75CBA4",
    },
    categories: [
      "Outdoors",
      "Food & Markets",
      "Culture",
      "Hidden Gems",
    ],
  },
} as const;

// Automatically create a type for our destination slugs
type DestinationSlug = keyof typeof destinations;

// Generate routes for every destination
export function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({
    slug,
  }));
}

// Dynamic destination page
export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Show 404 if the destination doesn't exist
  if (!(slug in destinations)) {
    notFound();
  }

  const destination = destinations[slug as DestinationSlug];

  // Set each city's theme colors
  const destinationColors = {
    "--destination-accent-light": destination.accent.light,
    "--destination-accent-dark": destination.accent.dark,
  } as CSSProperties;

  // Use an empty list until we add LA experiences
  const experiences =
    experiencesByCity[
      slug as keyof typeof experiencesByCity
    ] ?? [];

  return (
    <div
      className={styles.destinationTheme}
      style={destinationColors}
    >
      <Navbar />

      <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors">

        {/* City hero */}
        <section className="relative flex min-h-[520px] items-end overflow-hidden sm:min-h-[650px]">

          {/* City background photo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${destination.image}")`,
            }}
          />

          {/* Dark gradient overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
          />

          {/* City title and tagline */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 text-white sm:px-10 sm:pb-24">

            <Link
              href="/"
              className="mb-14 inline-flex items-center gap-2 text-sm text-white/85 transition hover:text-white"
            >
              <span aria-hidden="true">←</span>
              Back to exploring
            </Link>

            <div className="mb-5 flex items-center gap-3">
              <span className="h-0.5 w-7 rounded-full bg-[var(--destination-accent)]" />

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/90">
                {destination.country}
              </p>
            </div>

            <h1 className="font-serif text-7xl tracking-[-0.06em] sm:text-8xl lg:text-9xl">
              {destination.city}
            </h1>

            <p className="mt-5 max-w-xl text-xl font-light sm:text-2xl">
              {destination.tagline}
            </p>
          </div>
        </section>

        {/* City guide */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10">

          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--destination-accent)]">
              THE CITY GUIDE
            </p>

            <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">
              Discover {destination.city}
            </h2>

            <p className="mt-6 text-base leading-8 text-[var(--muted)]">
              {destination.description}
            </p>
          </div>

          {/* Experiences and category filters */}
          <ExperienceExplorer
            city={destination.city}
            experiences={experiences}
            fallbackImage={destination.image}
          />

        </section>
      </main>
    </div>
  );
}
