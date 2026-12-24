"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

export default function Hero() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const router = useRouter();

  
function handleSearch(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const cleanCity = city.trim();
  if (!cleanCity) return;

  const search = cleanCity.toLowerCase();

  const destinations = {
    tokyo: "/destinations/tokyo",
    barcelona: "/destinations/barcelona",
    seoul: "/destinations/seoul",
  } as const;

  const destination =
    destinations[search as keyof typeof destinations];

  if (destination) {
    router.push(destination);
  } else {
    setSearchedCity(cleanCity);
  }
}


  return (
    <section className="sq-ev-hero" aria-labelledby="sq-hero-heading">
      <div className="sq-ev-hero-photo" aria-hidden="true" />
      <div className="sq-ev-hero-fade" aria-hidden="true" />

      <div className="sq-ev-hero-content">
        <p className="sq-ev-kicker">
          <span className="sq-ev-kicker-dot" aria-hidden="true" />
          YOUR NEXT ADVENTURE STARTS HERE
        </p>
        <h1 className="sq-ev-heading" id="sq-hero-heading">
          Go somewhere <em>new.</em>
        </h1>
        <p className="sq-ev-description">
          Discover unique and popular places, plan your next adventure,
          and find the best experiences for your journey.
        </p>

        <form className="sq-ev-search" onSubmit={handleSearch} role="search">
          <svg aria-hidden="true" className="sq-ev-search-icon" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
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
          />
          <button type="submit" className="sq-ev-search-button">
            Search <span aria-hidden="true">↗</span>
          </button>
        </form>

        {searchedCity && (
          <p className="sq-ev-search-feedback" role="status" aria-live="polite">
            Explore <strong>{searchedCity}</strong> — destination search results are coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
