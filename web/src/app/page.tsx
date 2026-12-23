
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationCard from "@/components/DestinationCard";

const destinations = [
  {
    city: "Tokyo",
    country: "Japan",
    description: "Explore food, culture, and hidden gems.",
  },
  {
    city: "Barcelona",
    country: "Spain",
    description: "Discover beaches, nightlife, and local favorites.",
  },
  {
    city: "Seoul",
    country: "South Korea",
    description: "Experience cafés, entertainment, and city adventures.",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="mb-3 text-3xl font-bold text-[#1D2921]">
            Featured Destinations
          </h2>

          <p className="mb-8 text-[#506458]">
            Find your next adventure.
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.city}
                {...destination}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
