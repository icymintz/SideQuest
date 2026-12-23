"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function Hero() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanCity = city.trim();
    if (!cleanCity) return;
    setSearchedCity(cleanCity);
  }

  return (
    <section className="mx-auto max-w-[960px] px-5 pb-11 pt-16 text-center sm:px-8 sm:pb-14 sm:pt-20 lg:pt-24" aria-labelledby="hero-heading">
      <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#cfd9d0] bg-white/75 dark:border-[#365447] dark:bg-[#1b2d22] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#42644d] dark:text-[#b6d8be]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6b9d76]" aria-hidden="true" />
        The world is yours to explore
      </div>

      <h1 id="hero-heading" className="font-serif text-[clamp(3.7rem,8vw,7.1rem)] leading-[0.99] tracking-[-0.075em] text-[#1d2921] dark:text-[#f2f5ef]">
        Go somewhere <span className="italic text-[#315e49] dark:text-[#95c8a5]">new.</span>
      </h1>

      <p className="mx-auto mt-6 max-w-[560px] text-[15px] leading-[1.85] text-[#637168] dark:text-[#a8b9ab] sm:text-[17px]">
        Discover hidden gems, local favorites, and unforgettable moments—wherever curiosity takes you.
      </p>

      <form
        onSubmit={handleSearch}
        className="mx-auto mt-9 flex w-full max-w-[580px] items-center gap-3 rounded-full border border-[#E7E0D4] bg-[#FFFDF9]/90 py-2 pl-5 pr-2 shadow-[0_14px_40px_rgba(0,0,0,0.06)] backdrop-blur-md transition-colors dark:border-white/15 dark:bg-[#262626]/70 dark:shadow-[0_14px_40px_rgba(0,0,0,0.15)] sm:pl-6"
        role="search"
        >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#839088] dark:text-[#9aafa0]" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <input
          type="search"
          aria-label="Search for a city"
          placeholder="Where do you want to go?"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          className="min-w-0 flex-1 bg-transparent py-3 text-[13px] text-[#1d2921] outline-none placeholder:text-[#9ba59d] dark:text-[#edf5ec] dark:placeholder:text-[#8ea397] sm:text-sm"
        />
        <button type="submit" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#274e3c] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#1d392c] dark:bg-[#447d5f] dark:hover:bg-[#57946f] sm:px-6 sm:text-sm">
          Search <span aria-hidden="true">↗</span>
        </button>
      </form>

      {searchedCity && (
        <p className="mx-auto mt-5 text-sm text-[#315e49] dark:text-[#95c8a5]" role="status" aria-live="polite">
          Explore <strong>{searchedCity}</strong> — destination results are coming soon.
        </p>
      )}
    </section>
  );
}
