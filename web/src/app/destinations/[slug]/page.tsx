
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";

export const instant = false;

const destinations = {
  tokyo: {
    city: "Tokyo",
    country: "Japan",
    description: "Discover the energy, culture, and hidden corners of Tokyo.",
    experiences: [
      "Food & Cafés",
      "Hidden Gems",
      "Culture & Attractions",
      "Nightlife",
    ],
  },
  barcelona: {
    city: "Barcelona",
    country: "Spain",
    description: "Explore coastal neighborhoods, local food, and art.",
    experiences: [
      "Beaches",
      "Food & Cafés",
      "Architecture",
      "Nightlife",
    ],
  },
  seoul: {
    city: "Seoul",
    country: "South Korea",
    description: "Experience creative neighborhoods, cafés, and city life.",
    experiences: [
      "Food & Cafés",
      "Shopping",
      "Culture & Attractions",
      "Nightlife",
    ],
  },
};

type DestinationSlug = keyof typeof destinations;

export function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({ slug }));
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = destinations[slug as DestinationSlug];

  if (!destination) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#f8f7f2] text-[#1d2921] transition-colors dark:bg-[#101813] dark:text-[#f0f5ef]">
        <section className="mx-auto max-w-6xl px-6 py-16">
          <Link
            href="/"
            className="text-sm text-[#506458] hover:underline dark:text-[#a7bdac]"
          >
            ← Back to homepage
          </Link>

          <p className="mt-14 text-xs font-semibold uppercase tracking-[0.2em] text-[#688071] dark:text-[#a7bdac]">
            SideQuest / Destinations
          </p>

          <h1 className="mt-5 font-serif text-6xl tracking-tight md:text-8xl">
            {destination.city}
          </h1>

          <p className="mt-3 text-lg text-[#506458] dark:text-[#a7bdac]">
            {destination.country}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            {destination.description}
          </p>

          <div className="mt-20">
            <h2 className="font-serif text-3xl">
              What would you like to explore?
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {destination.experiences.map((category) => (
                <div
                  key={category}
                  className="rounded-2xl border border-[#dce4dc] bg-white p-7 dark:border-white/10 dark:bg-[#1b2b22]"
                >
                  <h3 className="text-lg font-semibold">
                    {category}
                  </h3>
                  <p className="mt-2 text-sm text-[#506458] dark:text-[#a7bdac]">
                    Discover experiences in {destination.city}.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
