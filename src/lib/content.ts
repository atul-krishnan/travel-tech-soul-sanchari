export const site = {
  name: "Soul Sanchari",
  domain: "https://soulsanchari.com",
  tagline: "Travel deeper into roads, cultures and stories.",
  description:
    "A cinematic Indian travel media brand for cultural travel, road trips, monsoon journeys, heritage stories, and first international trips for Indian travellers.",
  email: "hello@soulsanchari.com",
};

export type CategorySlug =
  | "india-travel"
  | "international-travel"
  | "culture-history"
  | "road-trips"
  | "travel-guides"
  | "videos";

export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: CategorySlug;
  destination?: string;
  region: string;
  publishedAt: string;
  readingTime: string;
  difficulty?: string;
  terrain?: string;
  bestVehicle?: string;
  leadMagnet?: string;
  route?: {
    title: string;
    embedUrl: string;
    stops: string[];
    warnings: string[];
  };
  image: string;
  imageAlt: string;
  tags: string[];
  featured?: boolean;
  sections: {
    heading: string;
    body: string[];
  }[];
};

export const founderProfile = {
  name: "Atul Krishnan",
  role: "Founder and editor, Soul Sanchari",
  philosophy:
    "Travel should slow you down enough to notice how roads, weather, food, architecture, language, and memory shape a place.",
  bio: [
    "Soul Sanchari is written from the point of view of an Indian traveller building a long-term archive of roads, cultures, and practical field notes. The work favours context over hurry: why a fort stands where it does, how a monsoon route changes with visibility, where local food belongs in a road story, and how first-time Indian travellers can move abroad with confidence.",
    "The brand is intentionally personal in V1. Readers should know that the editorial lens values cultural respect, route honesty, seasonal caution, local spending, and clear planning. The goal is not to collect places, but to understand them well enough to travel better.",
  ],
  values: [
    "Cultural context before checklists",
    "Road safety over itinerary completion",
    "Local voices and ethical spending",
    "Useful detail in Indian traveller terms",
  ],
};

export const categories: {
  slug: CategorySlug;
  title: string;
  navTitle: string;
  description: string;
  href: string;
}[] = [
  {
    slug: "india-travel",
    title: "India Travel",
    navTitle: "India",
    description:
      "Indian places, seasons, routes, stays, and travel notes written for people who want depth beyond checklists.",
    href: "/india",
  },
  {
    slug: "international-travel",
    title: "International Travel",
    navTitle: "International",
    description:
      "First trips, visa-friendly ideas, cultural etiquette, and practical itineraries for Indian travellers going abroad.",
    href: "/international",
  },
  {
    slug: "culture-history",
    title: "Culture & History",
    navTitle: "Culture",
    description:
      "Stories of forts, temple towns, foodways, rituals, architecture, memory, and the historic layers that shape travel.",
    href: "/culture-history",
  },
  {
    slug: "road-trips",
    title: "Road Trips",
    navTitle: "Road Trips",
    description:
      "Routes for cars and motorcycles, with fuel stops, rain notes, terrain, detours, and slower ways to read a landscape.",
    href: "/road-trips",
  },
  {
    slug: "travel-guides",
    title: "Travel Guides",
    navTitle: "Guides",
    description:
      "Useful, rankable guides with timing, budgets, packing notes, local context, and simple itineraries.",
    href: "/travel-guides",
  },
  {
    slug: "videos",
    title: "Videos",
    navTitle: "Videos",
    description:
      "Video-first travel stories, route diaries, location explainers, and companion posts for YouTube journeys.",
    href: "/videos",
  },
];

export const destinations = [
  {
    slug: "mahabaleshwar",
    title: "Mahabaleshwar",
    eyebrow: "Monsoon hills of Maharashtra",
    description:
      "Viewpoints wrapped in cloud, old market lanes, strawberry farms, forest roads, and wet-season drives across the Sahyadris.",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Green forest road landscape during monsoon",
    highlights: ["Monsoon viewpoints", "Panchgani detours", "Slow hill drives"],
  },
  {
    slug: "maharashtra",
    title: "Maharashtra",
    eyebrow: "Forts, ghats and coastal roads",
    description:
      "A state made for road trips: basalt forts, Konkan villages, monsoon ghats, temple towns, and long motorcycle weekends.",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Open road through a dramatic landscape",
    highlights: ["Weekend road trips", "Forts and ghats", "Konkan coast"],
  },
  {
    slug: "rajasthan",
    title: "Rajasthan",
    eyebrow: "Desert cities and living heritage",
    description:
      "Palaces, forts, stepwells, desert roads, craft towns, and the etiquette of travelling through royal and rural histories.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic Indian palace architecture",
    highlights: ["Forts", "Crafts", "Desert routes"],
  },
  {
    slug: "first-international-trips",
    title: "First International Trips",
    eyebrow: "For Indian travellers",
    description:
      "Practical first-abroad routes with visa clarity, comfort, culture, food familiarity, and realistic budgets.",
    image:
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Traveller looking over a scenic international city",
    highlights: ["Visa-friendly ideas", "Budget planning", "Culture notes"],
  },
];

export const articles: Article[] = [
  {
    slug: "mahabaleshwar-in-monsoon",
    title: "Mahabaleshwar in Monsoon: A Slow Guide to Mist, Markets and Ghats",
    dek: "How to plan a wet-season Mahabaleshwar trip without turning it into a rushed viewpoint checklist.",
    category: "india-travel",
    destination: "mahabaleshwar",
    region: "Maharashtra, India",
    publishedAt: "2026-06-03",
    readingTime: "8 min read",
    difficulty: "Easy to moderate",
    terrain: "Wet ghats, fog and market lanes",
    bestVehicle: "Car or motorcycle with rain-ready tyres",
    leadMagnet: "Monsoon Road Trip Packing Checklist",
    route: {
      title: "Mahabaleshwar monsoon orientation map",
      embedUrl:
        "https://www.google.com/maps?q=Mahabaleshwar%20Venna%20Lake%20Arthur%20Seat%20Panchgani&output=embed",
      stops: ["Venna Lake", "Old Mahabaleshwar market", "Arthur Seat", "Panchgani detour"],
      warnings: ["Fog can close viewpoints fast", "Avoid late-night ghat driving", "Keep waterfall edges off-limits"],
    },
    featured: true,
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Green monsoon forest road",
    tags: ["Mahabaleshwar", "Monsoon", "Maharashtra", "Hill stations"],
    sections: [
      {
        heading: "Why monsoon changes the place",
        body: [
          "Mahabaleshwar is not at its most convenient in the rain, but it is at its most atmospheric. The viewpoints disappear and return, the forest edges grow louder, and the road itself becomes part of the story.",
          "Plan the trip around slower movement: one major viewpoint window, one market walk, one warm meal, and one short detour toward Panchgani or Tapola rather than a packed route map.",
        ],
      },
      {
        heading: "A simple two-day route",
        body: [
          "Day one works best as an arrival day: Lingmala waterfall if visibility is kind, Venna Lake for an easy walk, then the old market for corn, chikki, strawberries, and rain gear you forgot to pack.",
          "On day two, begin early for Arthur Seat or Kate's Point, keep Panchgani as a flexible detour, and leave enough buffer for fog, traffic, and wet ghat driving.",
        ],
      },
      {
        heading: "Is Mahabaleshwar safe in monsoon?",
        body: [
          "Use tyres and brakes you trust, avoid late-night ghat driving, carry a dry bag for electronics, and do not chase waterfall edges for photographs.",
          "The best monsoon travel in the Sahyadris rewards patience. If visibility closes, switch from viewpoint hunting to food, forests, and stories from local shopkeepers.",
        ],
      },
    ],
  },
  {
    slug: "maharashtra-road-trips-for-weekends",
    title: "Maharashtra Road Trips for Long Weekends: Ghats, Forts and Coast",
    dek: "A founder-friendly route list for future Soul Sanchari road-trip coverage across Maharashtra.",
    category: "road-trips",
    destination: "maharashtra",
    region: "Maharashtra, India",
    publishedAt: "2026-06-03",
    readingTime: "7 min read",
    difficulty: "Moderate",
    terrain: "Ghats, coastal highways and fort approach roads",
    bestVehicle: "Car, ADV motorcycle or well-maintained touring bike",
    leadMagnet: "Weekend Road-Trip Budget Sheet",
    route: {
      title: "Maharashtra weekend road-trip starter map",
      embedUrl:
        "https://www.google.com/maps?q=Mumbai%20Mahabaleshwar%20Bhandardara%20Diveagar%20Maharashtra&output=embed",
      stops: ["Mumbai", "Mahabaleshwar", "Bhandardara", "Diveagar"],
      warnings: ["Check ghat closures in monsoon", "Do not overpack one weekend", "Fuel before remote detours"],
    },
    featured: true,
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A road leading through mountains",
    tags: ["Road trips", "Maharashtra", "Weekend travel", "Ghats"],
    sections: [
      {
        heading: "Build routes around a mood",
        body: [
          "Maharashtra is too varied for one generic road-trip list. A better structure is mood-led: monsoon ghats, fort climbs, Konkan food roads, temple-town loops, and motorcycle-friendly sunrise rides.",
          "For V1, Soul Sanchari can treat each route as a living guide that grows with fuel stops, stays, map screenshots, video embeds, and seasonal warnings.",
        ],
      },
      {
        heading: "Starter routes to cover",
        body: [
          "Mumbai to Mahabaleshwar works for monsoon hills. Pune to Bhandardara works for lakes, forts, and dark skies. Mumbai to Diveagar works for coastal food and slower beach towns.",
          "Add Rajmachi, Malshej, Kaas, Nashik, and the Ashtavinayak circuit as future route clusters rather than one-off posts.",
        ],
      },
    ],
  },
  {
    slug: "indian-forts-cultural-travel-guide",
    title: "How to Visit Indian Forts with Context, Not Just a Camera",
    dek: "A cultural traveller's framework for reading gates, water systems, temples, bastions, and memory at Indian forts.",
    category: "culture-history",
    destination: "maharashtra",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "9 min read",
    difficulty: "Easy to moderate",
    terrain: "Stone steps, exposed ramparts and uneven paths",
    bestVehicle: "Any vehicle plus good walking shoes",
    leadMagnet: "Fort Visit Etiquette Cheat Sheet",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Historic Indian architecture under warm light",
    tags: ["Indian forts", "History", "Culture", "Heritage travel"],
    sections: [
      {
        heading: "What should you look for at an Indian fort?",
        body: [
          "A fort is a system before it is a viewpoint. Notice where water was stored, how gates turn, where guards could see approaching routes, and how temples, granaries, and settlements relate to defence.",
          "This approach makes even a crowded tourist fort more meaningful because the walk becomes a way of understanding power, geography, labour, and survival.",
        ],
      },
      {
        heading: "Questions to carry",
        body: [
          "Who controlled this route? Where did water come from? What stories are official, and what stories survive in local memory? Which parts are restored, and which parts are still vulnerable?",
          "A Soul Sanchari fort article should end with practical respect: no littering, no loud music, no carving names, no risky edges, and no treating living shrines as photo props.",
        ],
      },
    ],
  },
  {
    slug: "indian-cultural-travel-without-tokenism",
    title: "Indian Cultural Travel Without Tokenism: A Practical Field Note",
    dek: "How to write and travel through living traditions with curiosity, humility, and useful context.",
    category: "culture-history",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "6 min read",
    difficulty: "Easy",
    terrain: "Living cultural spaces and heritage streets",
    bestVehicle: "Walk, public transport or local guide-led route",
    leadMagnet: "Cultural Etiquette Cheat Sheet",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Indian monument seen in morning light",
    tags: ["Cultural travel", "India", "Responsible travel", "Storytelling"],
    sections: [
      {
        heading: "Culture is not a backdrop",
        body: [
          "Good cultural travel writing treats rituals, food, dress, architecture, and oral history as living systems. It avoids turning people into scenery or reducing places to exotic mood.",
          "The simplest test is usefulness: does the article help a reader behave better, understand more, and spend money more thoughtfully in the place?",
        ],
      },
      {
        heading: "A repeatable article structure",
        body: [
          "Start with the story, then explain the context, then give the traveller practical ways to experience it respectfully. Close with local voices, reading links, and what not to do.",
          "This format gives Soul Sanchari a premium editorial voice while staying practical for search and social discovery.",
        ],
      },
    ],
  },
  {
    slug: "first-international-trips-for-indian-travellers",
    title: "First International Trips for Indian Travellers: Where to Begin",
    dek: "A practical shortlist for first-time Indian travellers who want comfort, culture, and manageable planning.",
    category: "international-travel",
    destination: "first-international-trips",
    region: "Asia and beyond",
    publishedAt: "2026-06-03",
    readingTime: "8 min read",
    difficulty: "Easy to moderate",
    terrain: "Airports, cities and first-arrival logistics",
    bestVehicle: "Public transport, taxis and short guided transfers",
    leadMagnet: "First International Trip Document Checklist",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Traveller overlooking an old city",
    tags: ["International travel", "Indian travellers", "First trip", "Visa"],
    sections: [
      {
        heading: "Choose ease before distance",
        body: [
          "A first international trip should reduce friction: simpler visas, familiar food options, reliable transport, direct flights where possible, and enough cultural difference to feel expansive.",
          "Thailand, Vietnam, Singapore, Dubai, Sri Lanka, Bali, and parts of Europe can all work, but the right choice depends on budget, travel style, documents, and appetite for uncertainty.",
        ],
      },
      {
        heading: "What Indian travellers should compare",
        body: [
          "Compare visa process, flight cost, local transport, vegetarian food access, weather, currency volatility, travel insurance, and how much local planning can be done from India.",
          "Future guides should include sample budgets in INR, visa notes, cultural etiquette, and a first-day plan to reduce arrival anxiety.",
        ],
      },
    ],
  },
  {
    slug: "motorcycle-monsoon-travel-checklist",
    title: "Motorcycle Monsoon Travel Checklist for the Western Ghats",
    dek: "A field-tested template for rain rides: gear, route choices, visibility, fatigue, and when to turn back.",
    category: "road-trips",
    destination: "maharashtra",
    region: "Western Ghats, India",
    publishedAt: "2026-06-03",
    readingTime: "6 min read",
    difficulty: "Moderate to hard",
    terrain: "Wet ghats, low visibility and slippery shoulders",
    bestVehicle: "Rain-ready motorcycle with reliable tyres and brakes",
    leadMagnet: "Monsoon Road Trip Packing Checklist",
    route: {
      title: "Western Ghats monsoon ride planning map",
      embedUrl:
        "https://www.google.com/maps?q=Western%20Ghats%20Malshej%20Ghat%20Tamhini%20Ghat%20Mahabaleshwar&output=embed",
      stops: ["Malshej Ghat", "Tamhini Ghat", "Mahabaleshwar", "Safe fuel halt"],
      warnings: ["Fog, moss and oil slicks reduce grip", "Avoid riding cold and tired", "Turn back before water crossings worsen"],
    },
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Motorcycle on an open road",
    tags: ["Motorcycle travel", "Monsoon", "Western Ghats", "Safety"],
    sections: [
      {
        heading: "Is it safe to ride in the Western Ghats during monsoon?",
        body: [
          "Rain gear matters, but monsoon riding is mostly about visibility, braking distance, cold fatigue, and decision-making. A short wet ride can be more draining than a long dry highway day.",
          "Pack waterproof gloves, a pinlock or anti-fog plan, dry base layers, reflective details, and a route that has safe exit points.",
        ],
      },
      {
        heading: "The turn-back rule",
        body: [
          "If fog removes lane visibility, if water crosses the road fast, or if the group is getting cold and silent, stop and reassess. The itinerary is never more important than the ride home.",
          "A good Soul Sanchari motorcycle story should include what was skipped. That honesty builds trust.",
        ],
      },
    ],
  },
  {
    slug: "travel-guide-template-indian-destinations",
    title: "The Soul Sanchari Travel Guide Template for Indian Destinations",
    dek: "A reusable structure for future destination guides that balances search, story, and practical planning.",
    category: "travel-guides",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "5 min read",
    difficulty: "Easy",
    terrain: "Template for any destination",
    bestVehicle: "Depends on destination",
    leadMagnet: "Travel Creator Field Notes Template",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A coastline with blue water and sand",
    tags: ["Travel guides", "Template", "SEO", "India"],
    sections: [
      {
        heading: "Use one repeatable guide format",
        body: [
          "Every destination guide should answer the same reader questions: why go, when to go, how to reach, what to do, where to stay, what to eat, budget, local context, safety, and a simple itinerary.",
          "The story can be cinematic, but the structure should be predictable. That is how a content brand becomes easier to maintain.",
        ],
      },
      {
        heading: "Ranking-friendly sections",
        body: [
          "Use clear H2s, short answers, internal links to related categories, original notes from the road, and practical details in INR where possible.",
          "Add photos, map notes, and embedded video later, but publish the written guide first when the route is clear.",
        ],
      },
    ],
  },
  {
    slug: "video-story-template-road-trip",
    title: "Video Story Template: Turning a Road Trip into a Searchable Article",
    dek: "A companion format for YouTube travel videos that gives viewers maps, context, gear notes, and related reading.",
    category: "videos",
    destination: "maharashtra",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "4 min read",
    difficulty: "Easy",
    terrain: "Creator workflow",
    bestVehicle: "Camera, notes app and route archive",
    leadMagnet: "Travel Creator Field Notes Template",
    image:
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Camera setup for travel video work",
    tags: ["Video", "YouTube", "Road trip", "Creator workflow"],
    sections: [
      {
        heading: "Make every video post useful",
        body: [
          "A video article should not simply embed a YouTube link. It should add route notes, chapter timestamps, gear used, lessons from the trip, and links to destination guides.",
          "This helps viewers who want to plan the journey, readers who arrive from Google, and future brand partners who want to understand the story format.",
        ],
      },
      {
        heading: "Suggested layout",
        body: [
          "Start with a short intro, add the video embed, list the route and stops, share behind-the-scenes choices, then link to the destination, road-trip, and gear resources pages.",
          "This turns each video into a durable web asset instead of a one-platform post.",
        ],
      },
    ],
  },
];

export const resources = [
  "Monsoon packing checklist",
  "Motorcycle ride prep list",
  "First international trip document checklist",
  "Fort visit etiquette guide",
  "Weekend road-trip budget sheet",
  "Travel creator field notes template",
];

export const upcomingArticleClusters = [
  {
    title: "India Travel & Culture",
    ideas: [
      "The Anatomy of a Stepwell: how to read Rajasthan's baoris beyond the photo stop",
      "The Monsoon Western Ghats Corridor from Mumbai or Pune to Goa through interior roads",
      "Understanding GI-tagged crafts through ethical artisan visits and local buying",
    ],
  },
  {
    title: "International Travel for Indian Travellers",
    ideas: [
      "The smooth transit guide to Southeast Asia: visas, currency traps and etiquette",
      "Slow travel in Sri Lanka by train for Indians seeking proximity, history and familiar food",
    ],
  },
  {
    title: "Road Trips & Practical Guides",
    ideas: [
      "The art of vehicle prep for rain: tyres, brakes, rust prevention and visibility",
      "The local food stops of NH48: dhabas, ancestral eateries and better highway breaks",
    ],
  },
];

export function getCategory(slug: CategorySlug) {
  return categories.find((category) => category.slug === slug);
}

export function getArticlesByCategory(slug: CategorySlug) {
  return articles.filter((article) => article.category === slug);
}

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}

export function getArticlesByDestination(slug: string) {
  return articles.filter((article) => article.destination === slug);
}
