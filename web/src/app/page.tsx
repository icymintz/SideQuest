
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationCard from "@/components/DestinationCard";

const destinations = [
  {
    city: "Tokyo",
    country: "Japan",
    description: "Neon-lit nights, hidden alleys, and unforgettable food.",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    number: "01",
  },
  {
    city: "Barcelona",
    country: "Spain",
    description: "Colorful architecture, warm beaches, and vibrant streets.",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=85",
    number: "02",
  },
  {
    city: "Seoul",
    country: "South Korea",
    description: "Late-night cafés, city lights, and creative neighborhoods.",
    image:
      "https://images.unsplash.com/photo-1727932160819-1e50d03cc8aa?auto=format&fit=crop&w=1200&q=85",
    number: "03",
  },
  {
    city: "Los Angeles",
    country: "United States",
    description: "Coastal sunsets, neighborhood gems, and creative city culture.",
    image:
      "https://images.unsplash.com/photo-1669643829611-86d8b332fc34?auto=format&fit=crop&w=1200&q=85",
    number: "04",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <div className="mx-auto max-w-[1470px] px-3 pt-5 sm:px-6 lg:px-8">
          <Hero />
        </div>

        <section
          id="destinations"
          aria-labelledby="destinations-title"
          className="mx-auto max-w-[1320px] scroll-mt-24 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:px-12"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#2E7D5B] dark:text-[#64C69A]">
                START EXPLORING
              </p>

              <h2
                id="destinations-title"
                className="font-serif text-[35px] leading-tight tracking-[-0.055em] text-[var(--foreground)] sm:text-[46px]"
              >
                Featured destinations
              </h2>
            </div>

            <p className="max-w-[270px] text-sm leading-relaxed text-[var(--muted)]">
              Your next favorite place might be somewhere unexpected.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 lg:gap-6">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.city}
                {...destination}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] px-5 py-7 text-center text-xs text-[var(--muted)]">
        © 2026 SideQuest · Go somewhere new.
      </footer>
    </>
  );
}
