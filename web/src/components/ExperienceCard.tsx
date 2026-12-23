import type { Experience } from "@/data/experiences";

type Props = {
  experience: Experience;
  city: string;
  fallbackImage: string;
  index: number;
};

export default function ExperienceCard({
  experience,
  city,
  fallbackImage,
  index,
}: Props) {
  // Safe, standard Maps search URL for real-world locations.
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${experience.title}, ${city}`
  )}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_8px_24px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(0,0,0,0.09)]">
      <div className="relative h-56 overflow-hidden bg-[#282828] sm:h-60">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.06]"
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.35), rgba(0,0,0,.05)), url("${experience.image ?? fallbackImage}")`,
            backgroundPosition: ["center", "65% center", "35% center", "center 70%"][index % 4],
          }}
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          {experience.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-6 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--destination-accent)]">
          {experience.neighborhood}
        </p>
        <h3 className="mt-2 font-serif text-[28px] leading-[1.12] tracking-[-0.03em] text-[var(--foreground)]">
          {experience.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)]">
          {experience.description}
        </p>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Find ${experience.title} on Google Maps (opens in a new tab)`}
          className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--destination-accent)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--destination-accent)]"
        >
          <span>View on map</span>
          <span className="text-xl text-[var(--destination-accent)]" aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
