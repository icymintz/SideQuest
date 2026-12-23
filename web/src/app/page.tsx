import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DestinationCard from "@/components/DestinationCard";

const destinations = [
  {
    city: "Tokyo",
    country: "Japan",
    description: "Neon-lit nights, hidden alleys, and unforgettable food.",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=85",
    number: "01",
  },
  {
    city: "Barcelona",
    country: "Spain",
    description: "Colorful architecture, warm beaches, and vibrant streets.",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=85",
    number: "02",
  },
  {
    city: "Seoul",
    country: "South Korea",
    description: "Late-night cafés, city lights, and creative neighborhoods.",
    image: "https://images.unsplash.com/photo-1727932160819-1e50d03cc8aa?auto=format&fit=crop&w=1200&q=85",
    number: "03",
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="destinations" className="mx-auto max-w-[1240px] scroll-mt-24 px-5 pb-24 sm:px-8 lg:px-12" aria-labelledby="destinations-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.23em] text-[#738778] dark:text-[#a4bba8]">START EXPLORING</p>
              <h2 id="destinations-title" className="font-serif text-[34px] leading-tight tracking-[-0.055em] text-[#1d2921] dark:text-[#eff5ee] sm:text-[42px]">Featured destinations</h2>
            </div>
            <p className="max-w-[275px] text-[13px] leading-relaxed text-[#77847a] dark:text-[#a4b3a7]">Your next favorite place might be somewhere unexpected.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {destinations.map((destination) => (
              <DestinationCard key={destination.city} {...destination} />
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-[#8c998e] dark:text-[#93a99a]">More destinations and personalized adventures are on the way.</p>
        </section>
      </main>
      <footer className="border-t border-[#1d2921]/10 px-5 py-7 text-center text-xs text-[#78857a] dark:border-white/10 dark:text-[#a4b6a7]">© 2026 SideQuest · Go somewhere new.</footer>
    </>
  );
}
