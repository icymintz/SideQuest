
/*
  SideQuest - Experience Data

  Editorial starter content featuring real locations.
  Prices, opening hours, ratings, and availability
  are not included yet.

  See PHOTO_SOURCES.md for image attribution.
*/

export type Experience = {
  id: string;
  title: string;
  category: string;
  neighborhood: string;
  description: string;
  image: string;
  testBudget?: "Free" | "$" | "$$" | "$$$";
};

// Added Los Angeles as our fourth destination
export type DestinationKey =
  | "tokyo"
  | "barcelona"
  | "seoul"
  | "los-angeles";

// Wikimedia Commons image helper
const commonsPhoto = (fileName: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    fileName
  )}?width=960`;

export const experiencesByCity: Record<
  DestinationKey,
  Experience[]
> = {
  // =========================
  // TOKYO
  // =========================
  tokyo: [
    {
      id: "sensoji",
      image: commonsPhoto("Sensoji 2023.jpg"),
      title: "Sensō-ji Temple",
      category: "Culture",
      neighborhood: "Asakusa",
      description:
        "Traditional temple grounds, lantern-filled gates, and a lively approach through old Tokyo.",
    },
    {
      id: "shibuya-crossing",
      image: commonsPhoto("Shibuya crossing at night.jpg"),
      title: "Shibuya Crossing",
      category: "City Life",
      neighborhood: "Shibuya",
      description:
        "A high-energy intersection surrounded by lights, shopping streets, and city life.",
    },
    {
      id: "meiji-jingu",
      image: commonsPhoto("Meiji Jingu 006.jpg"),
      title: "Meiji Jingu",
      category: "Nature & Calm",
      neighborhood: "Harajuku / Yoyogi",
      description:
        "A peaceful shrine surrounded by a forested precinct in the heart of Tokyo.",
    },
    {
      id: "nakamise-street",
      image: commonsPhoto("Nakamise1411.jpg"),
      title: "Nakamise Shopping Street",
      category: "Food & Markets",
      neighborhood: "Asakusa",
      description:
        "A lively temple approach with traditional snacks, crafts, and small shops.",
    },
  ],

  // =========================
  // BARCELONA
  // =========================
  barcelona: [
    {
      id: "park-guell",
      image: commonsPhoto("Park Guell Barcelona Spain.jpg"),
      title: "Park Güell",
      category: "Culture",
      neighborhood: "Gràcia",
      description:
        "Discover Gaudí's colorful mosaics, imaginative architecture, and city viewpoints.",
    },
    {
      id: "gothic-quarter",
      image: commonsPhoto(
        "Gothic Quarter, Barcelona, Spain (Unsplash t575xUOFyd8).jpg"
      ),
      title: "Gothic Quarter",
      category: "Neighborhoods",
      neighborhood: "Ciutat Vella",
      description:
        "Wander narrow historic streets, hidden squares, and centuries-old architecture.",
    },
    {
      id: "barceloneta",
      image: commonsPhoto("Barceloneta - Barcelona.jpg"),
      title: "Barceloneta Beach",
      category: "Outdoors",
      neighborhood: "La Barceloneta",
      description:
        "A sunny stretch of city beach with a popular waterfront promenade.",
    },
    {
      id: "boqueria",
      image: commonsPhoto("La Boqueria - 007.jpg"),
      title: "La Boqueria Market",
      category: "Food & Markets",
      neighborhood: "La Rambla",
      description:
        "Browse a colorful food market known for produce, snacks, and local flavors.",
    },
  ],

  // =========================
  // SEOUL
  // =========================
  seoul: [
    {
      id: "gyeongbokgung",
      image: commonsPhoto("Gyeongbokgung-G.JPG"),
      title: "Gyeongbokgung Palace",
      category: "Culture",
      neighborhood: "Jongno-gu",
      description:
        "Explore grand gates, open courtyards, and historic Korean royal architecture.",
    },
    {
      id: "gwangjang",
      image: commonsPhoto("Gwangjang Market, Seoul 01.jpg"),
      title: "Gwangjang Market",
      category: "Food & Markets",
      neighborhood: "Jongno-gu",
      description:
        "A bustling traditional market popular for Korean street food and stalls.",
    },
    {
      id: "bukchon",
      image: commonsPhoto(
        "Korean Traditional House (Unsplash).jpg"
      ),
      title: "Bukchon Hanok Village",
      category: "Neighborhoods",
      neighborhood: "Jongno-gu",
      description:
        "A residential historic district with traditional hanok-lined streets. Respect visitor restrictions.",
    },
    {
      id: "hongdae",
      image: commonsPhoto(
        "Hongdae, Seoul- Part II - Hongdae2237.jpg"
      ),
      title: "Hongdae",
      category: "City Life",
      neighborhood: "Mapo-gu",
      description:
        "A lively neighborhood known for shopping streets, music, and creative youth culture.",
    },
  ],

  // =========================
  // LOS ANGELES - MVP TEST CITY
  // =========================
  "los-angeles": [
    {
      id: "griffith-observatory",
      testBudget: "Free",
      image: commonsPhoto(
        "Griffith Observatory with Downtown Los Angeles In The Background - 54083860356.jpg"
      ),
      title: "Griffith Observatory",
      category: "Outdoors",
      neighborhood: "Griffith Park",
      description:
        "Explore panoramic views of Los Angeles, astronomy exhibits, and one of the city's most recognizable landmarks.",
    },
    {
      id: "grand-central-market",
      image: commonsPhoto("Grand central market.jpg"),
      title: "Grand Central Market",
      category: "Food & Markets",
      neighborhood: "Downtown Los Angeles",
      description:
        "Explore a historic food hall featuring local vendors, unique flavors, and a lively downtown atmosphere.",
    },
    {
      id: "santa-monica-pier",
      testBudget: "$$",
      image: commonsPhoto(
        "Santa Monica Pier in July 2024.JPG"
      ),
      title: "Santa Monica Pier",
      category: "Outdoors",
      neighborhood: "Santa Monica",
      description:
        "Enjoy ocean views, beachside activities, and the famous Santa Monica Pier along the Pacific coastline.",
    },
    {
      id: "getty-center",
      testBudget: "$$$",
      image: commonsPhoto("Aerial Getty Museum.jpg"),
      title: "The Getty Center",
      category: "Culture",
      neighborhood: "Brentwood",
      description:
        "Discover art collections, modern architecture, gardens, and sweeping views of Los Angeles.",
    },
  ],
};
