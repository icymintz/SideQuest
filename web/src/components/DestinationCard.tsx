
type DestinationCardProps = {
  city: string;
  country: string;
  description: string;
};

export default function DestinationCard({
  city,
  country,
  description,
}: DestinationCardProps) {
  return (
    <article className="rounded-2xl border border-[#dce4dc] bg-white p-6 shadow-sm transition hover:shadow-lg">
      <h3 className="text-xl font-semibold text-[#1D2921]">
        {city}
      </h3>
      <p className="mt-1 text-sm text-[#506458]">{country}</p>
      <p className="mt-4 text-[#506458]">{description}</p>
      <button className="mt-6 rounded-lg bg-[#274E3C] px-5 py-2 text-white hover:bg-[#1D392C]">
        Explore
      </button>
    </article>
  );
}
