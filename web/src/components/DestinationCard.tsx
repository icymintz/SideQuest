
import Link from "next/link";

type DestinationCardProps = {
  city: string;
  country: string;
  description: string;
  image: string;
  number: string;
};

export default function DestinationCard({
  city,
  country,
  description,
  image,
  number,
}: DestinationCardProps) {
  const slug = city.toLowerCase().trim().replace(/\s+/g, "-");

  return (
    <Link
      href={`/destinations/${slug}`}
      aria-label={`Explore ${city}, ${country}`}
      className="block rounded-[19px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#274E3C]"
    >
      <article className="group relative isolate h-[390px] overflow-hidden rounded-[19px] bg-[#314e42] shadow-[0_12px_30px_rgba(21,36,27,0.11)] sm:h-[440px] lg:h-[470px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          style={{ backgroundImage: `url('${image}')` }}
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/15"
          aria-hidden="true"
        />

        <div className="absolute left-5 top-5 rounded-full border border-white/50 bg-white/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur-md">
          {number} / FEATURED
        </div>

        <div className="absolute inset-x-0 bottom-0 px-6 pb-7 text-white sm:px-7 sm:pb-8">
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80">
            {country}
          </p>

          <h3 className="font-serif text-[37px] leading-none tracking-[-0.05em] sm:text-[44px]">
            {city}
          </h3>

          <p className="mt-3 max-w-[260px] text-[12px] leading-relaxed text-white/85">
            {description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-white/30 pt-4 text-xs font-medium">
            <span>Explore this destination</span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              {"\u2197"}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
