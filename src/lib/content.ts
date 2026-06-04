export const site = {
  name: "Soul Sanchari",
  domain: "https://soulsanchari.com",
  tagline: "Travel deeper into roads, cultures and stories.",
  description:
    "A cinematic Indian travel media brand for cultural travel, road trips, monsoon journeys, heritage stories, and first international trips for Indian travellers.",
  email: "hello@soulsanchari.com",
};

export type SocialLink = {
  platform: string;
  label: string;
  handle: string;
  // A real https URL renders as a live link AND is added to the Organization
  // `sameAs` schema for SEO. To add more platforms later (e.g. Pinterest, which
  // drives strong travel traffic), append an entry with a real url.
  url: string;
};

export const socials: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@soul.sanchari",
    url: "https://instagram.com/soul.sanchari",
  },
  {
    platform: "youtube",
    label: "YouTube",
    handle: "@thetravelcodebyatul",
    url: "https://youtube.com/@thetravelcodebyatul",
  },
];

// Only profiles with a real URL belong in structured data / "sameAs".
export const socialProfileUrls = socials
  .map((social) => social.url)
  .filter((url) => url.startsWith("http"));

export type CategorySlug =
  | "india-travel"
  | "international-travel"
  | "culture-history"
  | "road-trips"
  | "travel-guides"
  | "videos";

export type Faq = {
  question: string;
  answer: string;
};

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
  bestSeason?: string;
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
  // Optional FAQ block. Rendered on the article and emitted as FAQPage
  // structured data, which can surface as rich results in Google search.
  faqs?: Faq[];
};

export type Destination = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  // Optional planning fields. When present they render as a structured
  // "plan your trip" panel on the destination hub (best time, how to reach,
  // getting around, rough budget, and a short sample itinerary).
  bestTime?: string;
  howToReach?: string;
  gettingAround?: string;
  budget?: string;
  itinerary?: { day: string; detail: string }[];
};

export const founderProfile = {
  name: "Atul Krishnan",
  role: "Founder and editor, Soul Sanchari",
  philosophy:
    "Travel should slow you down enough to notice how roads, weather, food, architecture, language, and memory shape a place.",
  bio: [
    "Soul Sanchari is written from the point of view of an Indian traveller building a long-term archive of roads, cultures, and practical field notes. The work favours context over hurry: why a fort stands where it does, how a monsoon route changes with visibility, where local food belongs in a road story, and how first-time Indian travellers can move abroad with confidence.",
    "The writing is intentionally personal. The editorial lens values cultural respect, route honesty, seasonal caution, supporting local economies, and clear planning. The goal is not to collect places, but to understand them well enough to travel better.",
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
      "Useful, clear guides with timing, budgets, packing notes, local context, and simple itineraries.",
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

export const destinations: Destination[] = [
  {
    slug: "mahabaleshwar",
    title: "Mahabaleshwar",
    eyebrow: "Monsoon hills of Maharashtra",
    description:
      "Viewpoints wrapped in cloud, old market lanes, strawberry farms, forest roads, and wet-season drives across the Sahyadris.",
    image:
      "/images/sahyadri-monsoon-road.jpg",
    imageAlt: "Wet winding ghat road through misty Sahyadri hills",
    highlights: ["Monsoon viewpoints", "Panchgani detours", "Slow hill drives"],
    bestTime:
      "October to June for clear viewpoints; July to September for full monsoon atmosphere (expect fog and rain).",
    howToReach:
      "About 120 km from Pune (3 hours) and 250 km from Mumbai (5–6 hours) by road. Nearest railhead is Wathar; nearest airport is Pune.",
    gettingAround:
      "A private car or two-wheeler is most flexible for the scattered viewpoints. Local taxis run fixed-point sightseeing circuits.",
    budget:
      "A relaxed weekend for two runs roughly ₹8,000–15,000 including a mid-range stay, fuel, and food.",
    itinerary: [
      { day: "Day 1", detail: "Arrive, walk Venna Lake, explore the old market for strawberries and chikki, easy sunset point." },
      { day: "Day 2", detail: "Early start for Arthur Seat and Kate's Point, a Panchgani detour, then a slow drive back." },
    ],
  },
  {
    slug: "maharashtra",
    title: "Maharashtra",
    eyebrow: "Forts, ghats and coastal roads",
    description:
      "A state made for road trips: basalt forts, Konkan villages, monsoon ghats, temple towns, and long motorcycle weekends.",
    image:
      "/images/maharashtra-fort.jpg",
    imageAlt: "Basalt hill fort gateway in Maharashtra at golden hour",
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
    bestTime:
      "October to March, when desert days are warm and nights are cool. Avoid April to June, when temperatures cross 45°C.",
    howToReach:
      "Jaipur, Udaipur, and Jodhpur all have airports and major railheads. The classic loop is Jaipur–Jodhpur–Udaipur by road or rail.",
    gettingAround:
      "Trains connect the big cities comfortably; a hired car with a driver is the easiest way to reach forts, stepwells, and craft towns.",
    budget:
      "A week across two or three cities runs roughly ₹25,000–50,000 per person on a mid-range budget, more if you stay in heritage palaces.",
    itinerary: [
      { day: "Days 1–2", detail: "Jaipur: Amer Fort, the old city bazaars, Panna Meena ka Kund and Chand Baori stepwells nearby." },
      { day: "Days 3–4", detail: "Jodhpur: Mehrangarh Fort, the blue city lanes, and a desert sunset." },
      { day: "Days 5–6", detail: "Udaipur: lakes, the City Palace, and slow evenings by the water." },
    ],
  },
  {
    slug: "first-international-trips",
    title: "First International Trips",
    eyebrow: "For Indian travellers",
    description:
      "Practical first-abroad routes with visa clarity, comfort, culture, food familiarity, and realistic budgets.",
    image:
      "/images/first-international-planning.jpg",
    imageAlt: "Indian passport, travel adapter, rupee notes and planning tools for a first international trip",
    highlights: ["Visa-friendly ideas", "Budget planning", "Culture notes"],
  },
  {
    slug: "kerala",
    title: "Kerala",
    eyebrow: "Backwaters, temples and ritual art",
    description:
      "Temple towns, Theyyam season in the north, backwater routes, spice hills, and a green coastline made for slow travel.",
    image:
      "/images/kerala-backwaters.jpg",
    imageAlt: "Kerala backwater canal with coconut palms and a small wooden boat",
    highlights: ["Theyyam season", "Temple towns", "Backwaters"],
  },
  {
    slug: "manali",
    title: "Manali",
    eyebrow: "Himalayan trails and mountain towns",
    description:
      "Pine forests, alpine meadows, and high passes — a base for treks that range from easy day walks to demanding climbs.",
    image:
      "/images/manali-trekking.jpg",
    imageAlt: "Hikers on a Manali trail with pine forest and snow-capped Himalayan peaks",
    highlights: ["Beginner treks", "High passes", "Acclimatisation"],
    bestTime:
      "Late May to June and September to mid-October for trekking; December to February for snow. The monsoon brings landslide risk.",
    howToReach:
      "Roughly 540 km from Delhi (12–14 hours) by overnight Volvo bus. Nearest airport is Bhuntar (Kullu), about 50 km away.",
    gettingAround:
      "Local buses and shared cabs reach most trailheads; a rented two-wheeler works for short hops in the valley.",
    budget:
      "A 4–5 day budget trip from Delhi can run ₹10,000–18,000 per person including bus, basic stays, food, and a guided day trek.",
    itinerary: [
      { day: "Day 1", detail: "Arrive and acclimatise: old Manali, Hadimba temple, slow walks, plenty of water." },
      { day: "Day 2", detail: "Warm-up trek to Jogini Falls or the Lamadugh meadow." },
      { day: "Days 3–4", detail: "A guided Beas Kund trek, or a longer Hampta Pass / Bhrigu Lake route for the fit." },
    ],
  },
  {
    slug: "northeast-india",
    title: "Northeast India",
    eyebrow: "The Seven Sisters and the eastern hills",
    description:
      "Living root bridges, high-altitude lakes, river valleys, and slow hill roads across some of India's greenest, least-rushed states.",
    image:
      "/images/northeast-root-bridge.jpg",
    imageAlt: "Living root bridge over a stream in a misty Meghalaya forest",
    highlights: ["Living root bridges", "Permits and planning", "Slow valleys"],
  },
  // NOTE: The destinations below reuse existing photography as placeholders.
  // Swap `image`/`imageAlt` for original shots before publishing.
  {
    slug: "spiti",
    title: "Spiti Valley",
    eyebrow: "High Himalayan cold desert",
    description:
      "Monasteries above 4,000 m, river crossings, fossil villages, and one of India's most demanding and rewarding mountain road trips.",
    image: "/images/manali-trekking.jpg",
    imageAlt: "Snow-capped Himalayan peaks above a high mountain trail",
    highlights: ["Key Monastery", "High passes", "Acclimatisation"],
    bestTime:
      "Mid-June to September for the full Manali–Spiti circuit; the Shimla side stays open longer. Winter is for the truly prepared only.",
    howToReach:
      "Two routes: the gentler Shimla–Kinnaur road (better for acclimatising) or the higher, rougher Manali–Rohtang–Kunzum road.",
    gettingAround:
      "Self-drive SUV or motorcycle for flexibility; HRTC buses and shared cabs connect the main villages slowly.",
    budget:
      "An 8–10 day circuit runs roughly ₹25,000–45,000 per person including fuel, stays, and food, shared between a small group.",
    itinerary: [
      { day: "Days 1–2", detail: "Shimla to Kalpa via Kinnaur, climbing gently to help acclimatisation." },
      { day: "Days 3–5", detail: "Nako, Tabo and Dhankar monasteries, then Kaza as a base." },
      { day: "Days 6–8", detail: "Key Monastery, Kibber, Chicham bridge, Langza fossils, then exit over Kunzum to Manali." },
    ],
  },
  {
    slug: "ladakh",
    title: "Ladakh",
    eyebrow: "High passes and cold desert",
    description:
      "The big one for Indian riders and road-trippers: 5,000 m passes, turquoise lakes, Buddhist monasteries, and serious altitude.",
    image: "/images/motorcycle-monsoon-ghats.jpg",
    imageAlt: "Touring motorcycle parked on a high mountain road",
    highlights: ["Pangong Tso", "High passes", "Acclimatisation"],
    bestTime:
      "Mid-June to September, when the Srinagar and Manali highways are both open and lake roads are clear.",
    howToReach:
      "Fly into Leh for an easy arrival (but acclimatise hard), or ride/drive the Srinagar–Leh or Manali–Leh highways over several days.",
    gettingAround:
      "Hired SUV with a local driver, self-driven car, or motorcycle. Permits are needed for Nubra, Pangong, and border areas.",
    budget:
      "A 7–9 day trip runs roughly ₹30,000–60,000 per person depending on whether you fly in or ride, plus bike rental if applicable.",
    itinerary: [
      { day: "Days 1–2", detail: "Leh: rest and acclimatise fully. Short walks only, lots of water, no rushing to altitude." },
      { day: "Days 3–4", detail: "Nubra Valley over Khardung La, with a night at Hunder." },
      { day: "Days 5–6", detail: "Pangong Tso via Shyok or Chang La, then back toward Leh." },
    ],
  },
  {
    slug: "thailand",
    title: "Thailand",
    eyebrow: "An easy first trip abroad",
    description:
      "Temples, street food, islands, and friendly logistics — one of the smoothest first international trips for Indian travellers.",
    image: "/images/first-international-planning.jpg",
    imageAlt: "Passport, currency and planning tools for a first international trip",
    highlights: ["Visa on arrival", "Street food", "Island routes"],
    bestTime:
      "November to February for cool, dry weather. March to May is hot; June to October is the green, rainy, cheaper season.",
    howToReach:
      "Direct flights to Bangkok and Phuket from most major Indian cities, often 4–4.5 hours. Visa-on-arrival / e-visa options exist for Indians (always confirm current rules).",
    gettingAround:
      "Cheap and reliable: BTS and MRT in Bangkok, domestic flights and trains for distance, ferries between islands.",
    budget:
      "A week runs roughly ₹50,000–90,000 per person including flights, mid-range stays, food, and local transport.",
    itinerary: [
      { day: "Days 1–3", detail: "Bangkok: Grand Palace, temples, markets, street food, a day trip to Ayutthaya." },
      { day: "Days 4–7", detail: "Fly south for islands (Krabi or Phuket) or north to Chiang Mai for culture and hills." },
    ],
  },
  {
    slug: "vietnam",
    title: "Vietnam",
    eyebrow: "Value-rich Southeast Asia",
    description:
      "Old towns, limestone bays, coffee culture, and long scenic routes — a high-value, culturally rich trip that still feels familiar to Indian palates.",
    image: "/images/travel-planning-desk.jpg",
    imageAlt: "Notebook, map and phone arranged for trip planning",
    highlights: ["E-visa", "Ha Long Bay", "Coffee culture"],
    bestTime:
      "Vietnam is long, so seasons vary: March to April and September to November are the safest country-wide windows.",
    howToReach:
      "One-stop and some direct flights to Hanoi and Ho Chi Minh City from India. An e-visa is available for Indian travellers (confirm current rules).",
    gettingAround:
      "Domestic flights for the long north–south distance, plus trains, sleeper buses, and Grab in the cities.",
    budget:
      "A week runs roughly ₹45,000–80,000 per person — Vietnam is one of the better-value first trips abroad.",
    itinerary: [
      { day: "Days 1–3", detail: "Hanoi and a Ha Long or Lan Ha Bay overnight cruise." },
      { day: "Days 4–5", detail: "Fly central to Hoi An: lantern-lit old town, tailors, and beaches." },
      { day: "Days 6–7", detail: "Ho Chi Minh City and the Mekong Delta, or Da Nang for the coast." },
    ],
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
      "/images/sahyadri-monsoon-road.jpg",
    imageAlt: "Wet winding ghat road through misty Sahyadri hills",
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
    dek: "A starter set of Maharashtra routes, sorted by mood and season, for drivers and riders planning a long weekend away.",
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
      "/images/sahyadri-monsoon-road.jpg",
    imageAlt: "Western Ghats road curving through monsoon forest and mist",
    tags: ["Road trips", "Maharashtra", "Weekend travel", "Ghats"],
    sections: [
      {
        heading: "Build routes around a mood",
        body: [
          "Maharashtra is too varied for one generic road-trip list. A better way to choose is by mood: monsoon ghats, fort climbs, Konkan food roads, temple-town loops, and motorcycle-friendly sunrise rides.",
          "Treat each route as a living plan rather than a fixed itinerary. Note the fuel stops, the stays worth booking ahead, the viewpoints that depend on weather, and the seasonal warnings that change how you drive it.",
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
      "/images/maharashtra-fort.jpg",
    imageAlt: "Basalt hill fort gateway in Maharashtra at golden hour",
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
      "/images/cultural-travel-street.jpg",
    imageAlt: "Travellers walking respectfully through an Indian heritage town lane",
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
          "Start with the story, then explain the context, then give the traveller practical ways to experience it respectfully. Close with local voices, suggested reading, and what not to do.",
          "Done well, this keeps a place vivid on the page without flattening the people who live there into background — and it leaves the reader better prepared to visit with care.",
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
      "/images/first-international-planning.jpg",
    imageAlt: "Indian passport, travel adapter, rupee notes and planning tools for a first international trip",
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
      "/images/motorcycle-monsoon-ghats.jpg",
    imageAlt: "Touring motorcycle parked beside a wet Western Ghats road in monsoon mist",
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
    title: "How to Research Any Indian Destination Before You Go",
    dek: "A simple checklist for turning a vague travel idea into a real plan: when to go, how to reach, what to do, and what it will cost.",
    category: "travel-guides",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "5 min read",
    difficulty: "Easy",
    terrain: "Template for any destination",
    bestVehicle: "Depends on destination",
    leadMagnet: "Travel Creator Field Notes Template",
    image:
      "/images/travel-planning-desk.jpg",
    imageAlt: "Notebook, map, compass and phone arranged for Indian travel planning",
    tags: ["Travel guides", "Template", "SEO", "India"],
    sections: [
      {
        heading: "Answer the same ten questions every time",
        body: [
          "Before any trip, work through the same short list: why go, when to go, how to reach, what to do, where to stay, what to eat, what it costs, the local context, the safety notes, and a rough day-by-day plan.",
          "The destination changes, but the questions do not. Once you have a checklist you trust, planning a new place stops feeling overwhelming.",
        ],
      },
      {
        heading: "Get the practical details right",
        body: [
          "Pin down the things that derail trips: realistic budgets in rupees, how local transport actually works, opening days and timings, and whether the season you have chosen helps or hurts the experience.",
          "Write the plan down first, then add photos, map notes, and bookings as they firm up. A clear written plan is worth more than a folder of half-saved links.",
        ],
      },
    ],
  },
  {
    slug: "video-story-template-road-trip",
    title: "Turning a Road Trip Video into a Plan You Can Actually Follow",
    dek: "Why every Soul Sanchari video comes with a companion page of maps, stops, gear notes, and honest lessons from the road.",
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
        heading: "A video is the story; the page is the plan",
        body: [
          "Watching a route is inspiring, but it rarely tells you where to stop for fuel, which turn-off is easy to miss, or what the rider wishes they had packed. The companion page fills those gaps with route notes, timestamps, gear lists, and the honest lessons from the trip.",
          "That way the video can stay cinematic while the page does the practical work of helping you plan the same journey.",
        ],
      },
      {
        heading: "What you will find on every companion page",
        body: [
          "A short intro, the video itself, the route and its key stops, the behind-the-scenes choices that shaped the day, and links to the relevant destination, road-trip, and gear pages.",
          "The aim is simple: you should be able to watch the story, then leave with everything you need to drive or ride it yourself.",
        ],
      },
    ],
  },
  {
    slug: "theyyam-ritual-art-north-kerala",
    title: "Theyyam: Watching a God Take Human Form in North Kerala",
    dek: "A respectful guide to witnessing Theyyam — where it happens, how the season works, and how to attend without turning ritual into spectacle.",
    category: "culture-history",
    destination: "kerala",
    region: "Kannur and Kasaragod, Kerala",
    publishedAt: "2026-06-03",
    readingTime: "8 min read",
    difficulty: "Easy",
    terrain: "Village shrine courtyards (kavus) and temple grounds",
    bestVehicle: "Car or two-wheeler, ideally with a local host or guide",
    leadMagnet: "Kerala temple etiquette guide",
    image:
      "/images/theyyam-north-kerala.jpg",
    imageAlt: "Theyyam performer in a North Kerala shrine courtyard at night",
    tags: ["Theyyam", "Kerala", "Cultural travel", "Ritual art", "North Malabar"],
    sections: [
      {
        heading: "What Theyyam actually is",
        body: [
          "Theyyam is not a dance performance staged for visitors. It is a centuries-old ritual of North Malabar in which a performer, after long preparation, is believed to become a deity or ancestral spirit. Devotees come not to watch a show but to seek blessings, make vows, and speak with the god who has, for a few hours, taken human form.",
          "The costumes, towering headdresses, fire, and face paint are extraordinary to see — but they sit on top of a living belief system tied to specific shrines, families, and oral histories. Understanding that changes how you stand at the edge of a kavu and what you do with your camera.",
        ],
      },
      {
        heading: "When and where to see it",
        body: [
          "The main Theyyam season runs roughly from October or November to April or May, with performances tied to individual shrine calendars rather than a single ticketed schedule. Most happen in and around Kannur and Kasaragod districts, often overnight or beginning before dawn.",
          "There is no central booking office. The most reliable way in is through a local homestay, a Kannur-based host, or someone from the community who can tell you which kavu has a Theyyam on which night, and whether visitors are welcome that day.",
        ],
      },
      {
        heading: "How to attend with respect",
        body: [
          "Dress modestly, arrive quietly, and let devotees have the front. Always ask before photographing the performer or the rituals, and accept a no — some moments are not for cameras at all. Never treat the costume as a backdrop for portraits of yourself.",
          "Switch off flash, do not block the path of the Theyyam as it moves, and follow the lead of locals on where to sit or stand. If you are offered prasadam or a blessing, receive it graciously. The best way to thank a community is to spend locally and to leave the place exactly as you found it.",
        ],
      },
    ],
  },
  {
    slug: "kerala-temples-slow-travel-guide",
    title: "A Slow Traveller's Guide to Kerala's Temples",
    dek: "Beyond the famous names — how to visit Kerala's temples with an eye for ritual, architecture, dress codes, and the rhythm of the day.",
    category: "culture-history",
    destination: "kerala",
    region: "Kerala, India",
    publishedAt: "2026-06-03",
    readingTime: "9 min read",
    difficulty: "Easy",
    terrain: "Temple complexes with dress codes and fixed timings",
    bestVehicle: "Car, KSRTC buses or a two-wheeler for short hops",
    leadMagnet: "Kerala temple etiquette guide",
    image:
      "/images/kerala-temple-courtyard.jpg",
    imageAlt: "Traditional Kerala temple courtyard with brass lamps and tiled roofs",
    tags: ["Kerala temples", "Culture", "Heritage travel", "South India"],
    sections: [
      {
        heading: "Temples are living spaces, not monuments",
        body: [
          "Kerala's temples — from the grandeur of Padmanabhaswamy in Thiruvananthapuram to small village shrines under banyan trees — are working places of worship first. The architecture is worth slowing down for: tiled roofs, wooden carvings, lamp-lined sanctums, and the koothambalams where temple arts are still performed.",
          "Visit early and you will catch the temple at its most alive: oil lamps, the smell of incense and camphor, and a steady rhythm of devotees that has nothing to do with tourism.",
        ],
      },
      {
        heading: "Dress codes and timings to know",
        body: [
          "Many Kerala temples follow strict dress codes. Men are often required to remove shirts or wear a mundu, and women are expected to dress in a sari, set-mundu, or salwar — shorts and short skirts are usually not allowed. Some temples, including Guruvayur and Padmanabhaswamy, permit entry only to Hindus, so check before you plan a visit.",
          "Temples typically close for a few hours in the afternoon, so plan around morning and evening darshan windows. Photography inside sanctums is frequently prohibited; look for signage or simply ask, and keep your phone away during rituals.",
        ],
      },
      {
        heading: "A respectful temple day",
        body: [
          "Leave your footwear at the designated stand, keep your voice low, and follow the clockwise flow of devotees around the sanctum. Carry a little cash for offerings and the footwear counter, and avoid leather items where they are discouraged.",
          "Pair a temple visit with the life around it — the flower sellers, the meals served on banana leaves, the tank where people bathe before prayer. That context turns a quick photo stop into something you actually remember.",
        ],
      },
    ],
  },
  {
    slug: "treks-around-manali-beginner-guide",
    title: "Treks Around Manali: A First-Timer's Guide to the Trails",
    dek: "Beginner-friendly to demanding trails near Manali — when to go, how hard each is, and how to acclimatise before you climb.",
    category: "india-travel",
    destination: "manali",
    region: "Himachal Pradesh, India",
    publishedAt: "2026-06-03",
    readingTime: "8 min read",
    difficulty: "Easy to hard, by trail",
    terrain: "Pine forest, alpine meadows, high passes and snow",
    bestVehicle: "Shared cab or bus to trailheads, then on foot",
    leadMagnet: "Himalayan trek packing list",
    route: {
      title: "Manali trekking trailheads",
      embedUrl:
        "https://www.google.com/maps?q=Manali%20Hampta%20Pass%20Beas%20Kund%20Bhrigu%20Lake%20Himachal&output=embed",
      stops: ["Manali (acclimatise)", "Jogini Falls / Lamadugh", "Beas Kund", "Hampta Pass or Bhrigu Lake"],
      warnings: [
        "Spend a day acclimatising before climbing high",
        "Weather changes fast above the treeline",
        "Avoid high passes in heavy monsoon and early snow",
      ],
    },
    image:
      "/images/manali-trekking.jpg",
    imageAlt: "Hikers on a Manali trail with pine forest and snow-capped Himalayan peaks",
    tags: ["Manali", "Trekking", "Himachal", "Himalayas", "Adventure"],
    sections: [
      {
        heading: "Acclimatise before you climb",
        body: [
          "Manali sits at a comfortable altitude, but the trails around it rise quickly. Give yourself at least a day in town before a high trek, drink plenty of water, and watch for headaches, nausea, or breathlessness — the early signs of altitude sickness. If symptoms build, descend rather than push on.",
          "A short warm-up walk like Jogini Falls or the Lamadugh meadow on your first full day is a smart way to test your legs and lungs before committing to anything higher.",
        ],
      },
      {
        heading: "Trails by difficulty",
        body: [
          "For easy days, Jogini Falls and Lamadugh offer forest paths and meadow views without serious altitude. For a step up, Beas Kund — the glacial source of the Beas river — is a popular moderate trek through the Solang valley.",
          "For more demanding multi-day routes, Hampta Pass crosses from green Kullu valleys into the stark Lahaul desert, and Bhrigu Lake climbs to a high alpine lake above the treeline. Both reward fitness, layered clothing, and a guide who knows the conditions.",
        ],
      },
      {
        heading: "Season, guides and safety",
        body: [
          "Late May to June and September to mid-October are the most reliable trekking windows. The monsoon brings landslides and slippery trails, while winter buries the higher routes in snow. Always check current conditions locally before you set out.",
          "Use a registered local guide or operator for anything beyond a day walk, carry proper layers and rain protection, and never trek high alone. Leaving an itinerary with your homestay is a simple habit that matters when phone signal disappears.",
        ],
      },
    ],
  },
  {
    slug: "northeast-india-first-trip-guide",
    title: "Northeast India: How to Plan a First Trip to the Seven Sisters",
    dek: "Living root bridges, high lakes and slow valleys — a grounded first-trip plan for Northeast India, including permits and seasons.",
    category: "india-travel",
    destination: "northeast-india",
    region: "Northeast India",
    publishedAt: "2026-06-03",
    readingTime: "9 min read",
    difficulty: "Easy to moderate",
    terrain: "Hill roads, river valleys, forests and high passes",
    bestVehicle: "Shared Sumo, private cab, or careful self-drive",
    leadMagnet: "Northeast permits and ILP guide",
    image:
      "/images/northeast-root-bridge.jpg",
    imageAlt: "Living root bridge over a stream in a misty Meghalaya forest",
    tags: ["Northeast India", "Meghalaya", "Arunachal Pradesh", "Permits", "Slow travel"],
    sections: [
      {
        heading: "One region, very different states",
        body: [
          "The Northeast is not one place. Meghalaya is waterfalls, caves, and Cherrapunji's famous living root bridges; Assam is the Brahmaputra, tea gardens, and Kaziranga's rhinos; Arunachal is high monasteries and remote valleys; Sikkim, Nagaland, Manipur, Mizoram, and Tripura each have their own pace and culture.",
          "For a first trip, resist the urge to cover everything. Pairing Assam with Meghalaya, or basing a slower loop around Sikkim and the Darjeeling hills, gives you depth instead of a blur of overnight drives.",
        ],
      },
      {
        heading: "Permits and paperwork",
        body: [
          "Some states require an Inner Line Permit (ILP) for Indian travellers — Arunachal Pradesh, Nagaland, Mizoram, and Manipur among them — while certain border areas need additional Protected Area Permits. Rules change, so confirm the current requirement for your specific destination before you book.",
          "ILPs can often be applied for online or on arrival, but carry printed copies and your ID. Building a buffer day into your plan for paperwork and slow mountain roads will save you a lot of stress.",
        ],
      },
      {
        heading: "When to go and a realistic first route",
        body: [
          "October to April is generally the most settled season, with clear skies and easier roads; the monsoon is lush but brings landslides, especially in Meghalaya and the hills. Spring adds rhododendrons and festivals in several states.",
          "A grounded first route: land in Guwahati, give Kaziranga a couple of days, then climb to Shillong and Cherrapunji for the root bridges and canyons. Travel by shared Sumo or a hired cab, eat local, and let the region's slowness set your pace rather than fighting it.",
        ],
      },
    ],
  },
  {
    slug: "spiti-valley-road-trip-guide",
    title: "Spiti Valley Road Trip: A Slow, Safe Guide to the Cold Desert",
    dek: "How to plan the Spiti circuit with the right direction, real acclimatisation, and honest notes on roads, fuel, and altitude.",
    category: "road-trips",
    destination: "spiti",
    region: "Himachal Pradesh, India",
    publishedAt: "2026-06-04",
    readingTime: "10 min read",
    difficulty: "Hard",
    terrain: "High passes, river crossings, rough unpaved sections above 4,000 m",
    bestVehicle: "High-clearance SUV or a well-prepped motorcycle",
    bestSeason: "Mid-June to September",
    leadMagnet: "Himalayan high-altitude packing list",
    route: {
      title: "Spiti circuit orientation map",
      embedUrl:
        "https://www.google.com/maps?q=Shimla%20Kalpa%20Tabo%20Kaza%20Key%20Monastery%20Kunzum%20Manali&output=embed",
      stops: ["Shimla", "Kalpa (Kinnaur)", "Tabo", "Kaza", "Key Monastery", "Kunzum La"],
      warnings: [
        "Climb via Shimla side first to acclimatise",
        "Carry spare fuel: long gaps between pumps after Kaza",
        "Afternoon river crossings run higher — cross early",
      ],
    },
    image: "/images/manali-trekking.jpg",
    imageAlt: "Snow-capped Himalayan peaks above a high mountain trail",
    tags: ["Spiti Valley", "Road trips", "Himachal", "High altitude", "Motorcycle travel"],
    sections: [
      {
        heading: "Direction matters more than you think",
        body: [
          "Spiti can be driven from the Shimla side or the Manali side, and the direction you choose is really a decision about altitude. Entering through Shimla and Kinnaur means you gain height gradually over several days, which gives your body time to adjust. Coming straight over the Manali–Rohtang–Kunzum road throws you above 4,000 m fast and is a common reason people fall ill on day two.",
          "For a first Spiti trip, the gentle answer is almost always: go up the Kinnaur side, come down the Manali side. You see more, you climb slower, and you finish on the dramatic high passes rather than starting cold and sick.",
        ],
      },
      {
        heading: "Acclimatisation is the whole trip, not a delay",
        body: [
          "Altitude sickness does not care how fit you are. The fix is boring and it works: climb slowly, sleep low when you can, drink far more water than feels normal, skip alcohol, and never ignore a headache that keeps building. If symptoms worsen at rest, the only real treatment is to descend.",
          "Build a rest day into Kalpa or Kaza rather than treating it as wasted time. The monasteries, the fossil village at Langza, and the Chicham bridge are worth slow days anyway.",
        ],
      },
      {
        heading: "Roads, fuel, and the honest risks",
        body: [
          "Spiti's roads range from smooth tarmac to broken track, with water crossings that swell through the afternoon as glaciers melt. Cross them early in the day, watch for falling rock on the Kinnaur stretch, and never push to reach a town after dark.",
          "Fuel is the other planning point: the stretch between Kaza and the next reliable pump is long, so top up at every opportunity and carry a little extra. A good Spiti story is one where you turned back from something rather than one where you got lucky.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Spiti Valley safe for a first-time high-altitude road trip?",
        answer:
          "Yes, if you acclimatise properly and respect the conditions. Enter via the Shimla–Kinnaur side to gain altitude gradually, build in rest days, carry medication for altitude sickness, and avoid driving after dark. Most problems come from rushing to height, not from the roads themselves.",
      },
      {
        question: "What is the best time to visit Spiti Valley?",
        answer:
          "Mid-June to September is the window when the full Manali–Spiti circuit is open and the high passes are clear. The Shimla side stays accessible for longer on either end of the season. Winter Spiti is possible but only for very experienced, well-equipped travellers.",
      },
      {
        question: "How many days do you need for the Spiti circuit?",
        answer:
          "Plan 8 to 10 days for the full loop with proper acclimatisation. You can do a shorter Shimla-side-only trip in about 6 days, but rushing the circuit in less time is the main cause of altitude illness.",
      },
      {
        question: "Car or motorcycle for Spiti?",
        answer:
          "Both work. A high-clearance SUV is more forgiving for families and luggage; a well-prepared motorcycle is more immersive for experienced riders. Either way, carry spare fuel, basic spares, and tow/recovery awareness for the rough sections.",
      },
    ],
  },
  {
    slug: "ladakh-road-trip-first-timers",
    title: "Ladakh for First-Timers: How to Plan It Without Getting Sick",
    dek: "Fly in or ride in? How to acclimatise, what permits you need, and a realistic first Ladakh route for Indian travellers.",
    category: "road-trips",
    destination: "ladakh",
    region: "Ladakh, India",
    publishedAt: "2026-06-04",
    readingTime: "9 min read",
    difficulty: "Moderate to hard",
    terrain: "High passes above 5,000 m, cold desert, long remote stretches",
    bestVehicle: "Hired SUV, self-drive car, or rented motorcycle",
    bestSeason: "Mid-June to September",
    leadMagnet: "Ladakh permits and acclimatisation checklist",
    route: {
      title: "Ladakh first-trip orientation map",
      embedUrl:
        "https://www.google.com/maps?q=Leh%20Khardung%20La%20Nubra%20Pangong%20Tso%20Chang%20La&output=embed",
      stops: ["Leh (acclimatise)", "Khardung La", "Nubra Valley", "Pangong Tso", "Chang La"],
      warnings: [
        "Spend two full days in Leh before going higher",
        "Carry permits for Nubra, Pangong and border areas",
        "Mobile signal is patchy — only postpaid Indian SIMs work",
      ],
    },
    image: "/images/motorcycle-monsoon-ghats.jpg",
    imageAlt: "Touring motorcycle parked on a high mountain road",
    tags: ["Ladakh", "Road trips", "Motorcycle travel", "High altitude", "Pangong"],
    sections: [
      {
        heading: "Fly in or ride in?",
        body: [
          "Flying into Leh is the fastest way to start, but it drops you at 3,500 m with no gradual climb, so you must rest hard for the first two days. Riding or driving in over the Manali–Leh or Srinagar–Leh highways takes longer but lets your body adjust along the way, and the journey itself is half the trip.",
          "For most first-timers short on leave, the realistic plan is to fly in and then genuinely rest in Leh before going anywhere high. The mistake is landing and driving straight to Khardung La on day one.",
        ],
      },
      {
        heading: "Permits and paperwork",
        body: [
          "Indian travellers need Inner Line Permits for Nubra Valley, Pangong Tso, and several border areas. These are quick to arrange online or through a Leh travel agent, but you must carry printed copies and your ID — checkpoints will turn you back without them.",
          "Note that only postpaid Indian SIM cards work in Ladakh, and signal disappears for long stretches. Tell someone your route, download offline maps, and do not rely on your phone for navigation or emergencies.",
        ],
      },
      {
        heading: "A realistic first route",
        body: [
          "A grounded first Ladakh week looks like this: two days resting and acclimatising in Leh with short local sightseeing, then Nubra Valley over Khardung La with a night at Hunder, then Pangong Tso, then back toward Leh. That is enough to see the icons without a punishing daily schedule.",
          "Resist the urge to add Tso Moriri, Hanle, and Zanskar to the same trip. Ladakh rewards fewer places done slowly far more than a checklist driven at altitude on tired legs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a beginner do a Ladakh road trip?",
        answer:
          "Yes. Plenty of first-timers do Ladakh every season. The key is acclimatisation, not riding skill: rest two full days in Leh before going higher, hydrate, and ascend gradually. If you are nervous about riding, hire an SUV with a local driver and enjoy the same route.",
      },
      {
        question: "Do Indian travellers need permits for Ladakh?",
        answer:
          "Yes. You need Inner Line Permits for Nubra Valley, Pangong Tso, and border areas. They can be arranged online or through a Leh agent within a day. Always carry printed copies and a government ID, as you will be checked at multiple points.",
      },
      {
        question: "What is the best time to visit Ladakh?",
        answer:
          "Mid-June to September, when both the Srinagar–Leh and Manali–Leh highways are open and the roads to Pangong and Nubra are clear. May and early October are shoulder months with more weather risk.",
      },
      {
        question: "How do you avoid altitude sickness in Ladakh?",
        answer:
          "Rest for the first two days at Leh's altitude before going higher, drink plenty of water, avoid alcohol and heavy exertion early on, and ascend gradually. Consult a doctor about preventive medication, and descend immediately if symptoms get worse at rest.",
      },
    ],
  },
  {
    slug: "thailand-first-trip-indian-travellers",
    title: "Thailand for Indian Travellers: A Smooth First Trip Abroad",
    dek: "Visas, budgets in rupees, vegetarian food, and a simple first-trip route — why Thailand is the easiest place to start travelling abroad.",
    category: "international-travel",
    destination: "thailand",
    region: "Thailand",
    publishedAt: "2026-06-04",
    readingTime: "9 min read",
    difficulty: "Easy",
    terrain: "Cities, temples, islands and easy public transport",
    bestVehicle: "Trains, ferries, domestic flights and metered taxis",
    bestSeason: "November to February",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/first-international-planning.jpg",
    imageAlt: "Passport, currency and planning tools for a first international trip",
    tags: ["Thailand", "International travel", "Indian travellers", "First trip", "Southeast Asia"],
    sections: [
      {
        heading: "Why Thailand is the easy first step",
        body: [
          "Thailand reduces almost every kind of first-trip friction. Flights from Indian metros are short and frequent, entry for Indian passport holders has historically been simple (always confirm the current visa rule before you book), the tourist infrastructure is excellent, and English signage is everywhere a first-timer needs it.",
          "It is also forgiving on food. Vegetarians and people easing into new cuisines will find Indian restaurants in every tourist area, plus plenty of recognisable vegetable, rice, and noodle dishes alongside the street food.",
        ],
      },
      {
        heading: "Money, budget, and staying safe",
        body: [
          "Carry a mix of a forex card and some cash in Thai baht, and use ATMs sparingly because of per-withdrawal fees. A week for one person on a mid-range budget typically lands between ₹50,000 and ₹90,000 including flights, stays, food, and local transport — less if you travel in the cheaper green season.",
          "Thailand is broadly safe for tourists, including solo travellers, but the usual rules apply: agree taxi fares or insist on the meter, be wary of 'the temple is closed, come to this shop' scams, and keep your documents and a backup of them separate from your cash.",
        ],
      },
      {
        heading: "A simple first-trip route",
        body: [
          "A clean first week is three days in Bangkok — the Grand Palace, the temples, the markets, a day trip to the old capital at Ayutthaya — and then a flight south to Krabi or Phuket for islands, or north to Chiang Mai for cooler hills, culture, and food.",
          "Resist trying to do beaches and the north in one short trip. Pick one direction, travel it slowly, and leave the rest as a reason to come back.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Thailand a good first international trip for Indians?",
        answer:
          "Yes — it is one of the most popular first trips abroad for Indian travellers because flights are short and frequent, entry is straightforward, the country is affordable, English works in tourist areas, and Indian and vegetarian food is easy to find.",
      },
      {
        question: "How much does a Thailand trip cost from India?",
        answer:
          "A week for one person on a mid-range budget usually costs about ₹50,000–90,000 including return flights, mid-range stays, food, and local transport. The rainy June–October season is noticeably cheaper than the November–February peak.",
      },
      {
        question: "Is vegetarian food easy to find in Thailand?",
        answer:
          "Yes, especially in tourist areas, which have Indian restaurants and many vegetable, rice, and noodle options. Learn the phrase for 'no fish sauce' or carry a written note, since some dishes use it by default.",
      },
      {
        question: "When is the best time to visit Thailand?",
        answer:
          "November to February is the cool, dry, and most comfortable season. March to May is hot, and June to October is the green, rainy season, which is cheaper and still very doable with some flexibility.",
      },
    ],
  },
  {
    slug: "vietnam-guide-indian-travellers",
    title: "Vietnam for Indian Travellers: High Value, Big Variety",
    dek: "A practical Vietnam guide for Indians — e-visa, north-to-south planning, realistic budgets, and how to handle the distances.",
    category: "international-travel",
    destination: "vietnam",
    region: "Vietnam",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    difficulty: "Easy to moderate",
    terrain: "Cities, coast, limestone bays and long north–south distances",
    bestVehicle: "Domestic flights, trains, sleeper buses and ride-hailing",
    bestSeason: "March–April and September–November",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/travel-planning-desk.jpg",
    imageAlt: "Notebook, map and phone arranged for trip planning",
    tags: ["Vietnam", "International travel", "Indian travellers", "Southeast Asia", "Budget travel"],
    sections: [
      {
        heading: "Why Vietnam punches above its budget",
        body: [
          "Vietnam delivers an unusual amount of variety for the money: the limestone bays of the north, the lantern-lit old town of Hoi An, French-Vietnamese coffee culture, and a long coastline of beaches and food. For Indian travellers, an e-visa is available (confirm the current process before booking), and costs stay low compared with most of Asia.",
          "It also tends to feel familiar at the table. Rice, noodles, herbs, and plenty of vegetable dishes make it easier than people expect, and larger towns have Indian restaurants for when you want something from home.",
        ],
      },
      {
        heading: "Plan around the distance",
        body: [
          "The single biggest planning mistake is underestimating how long Vietnam is. Hanoi in the north and Ho Chi Minh City in the south are over 1,100 km apart, so trying to 'do the whole country' in a week means living on overnight buses. Use cheap domestic flights to cover the big jumps and travel slowly within a region.",
          "Seasons also vary by region because the country spans so much latitude. March to April and September to November are the safest country-wide windows; otherwise check the specific area you are visiting.",
        ],
      },
      {
        heading: "A realistic week",
        body: [
          "A satisfying first week: Hanoi and an overnight cruise on Ha Long or the quieter Lan Ha Bay, then a flight to Da Nang for Hoi An's old town, tailors, and beaches. If you have more time, add Ho Chi Minh City and a Mekong Delta day at the end.",
          "Book the Ha Long cruise and any sleeper trains ahead in peak season, carry small cash for street food and Grab rides, and budget roughly ₹45,000–80,000 per person for the week including flights.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Indian travellers need a visa for Vietnam?",
        answer:
          "Yes. Vietnam offers an e-visa that Indian passport holders can apply for online before travelling. Processing usually takes a few working days. Always confirm the current requirement and fee on the official portal before booking flights.",
      },
      {
        question: "How much does a Vietnam trip cost from India?",
        answer:
          "Vietnam is excellent value: a week typically costs about ₹45,000–80,000 per person including flights, mid-range stays, food, and local transport. Eating at street stalls and using domestic flights or sleeper buses keeps costs down.",
      },
      {
        question: "Is one week enough for Vietnam?",
        answer:
          "One week is enough for one region done well — for example the north (Hanoi and Ha Long Bay) plus central Vietnam (Hoi An). Trying to cover the whole north–south length in a week means too much time in transit. Use domestic flights for the big jumps.",
      },
    ],
  },
  {
    slug: "rajasthan-stepwells-baori-guide",
    title: "Reading Rajasthan's Stepwells: A Traveller's Guide to Baoris",
    dek: "How to look at a baori beyond the photo stop — the engineering, the history, and where to see Rajasthan's finest stepwells.",
    category: "culture-history",
    destination: "rajasthan",
    region: "Rajasthan, India",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    difficulty: "Easy",
    terrain: "Historic town sites with steep, often unrailed steps",
    bestVehicle: "Car or hired cab between towns, then on foot",
    bestSeason: "October to March",
    leadMagnet: "Rajasthan heritage etiquette guide",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Historic Rajasthan stone architecture",
    tags: ["Rajasthan", "Stepwells", "Baori", "Culture", "Heritage travel", "Architecture"],
    sections: [
      {
        heading: "A stepwell is engineering before it is a backdrop",
        body: [
          "A baori is not built for the view. It is a water-harvesting system designed for a desert, reaching down through tiers of steps to a water table that rose and fell with the seasons. The geometry that makes stepwells so photogenic — those repeating, criss-crossing flights of stairs — exists so people could always reach the water, however high or low it stood.",
          "Once you see a baori as a solution to thirst rather than a film set, the whole structure reads differently: the shaded galleries where people rested, the temples and niches built into the walls, and the cool air that still pools at the bottom on the hottest day.",
        ],
      },
      {
        heading: "Where to see Rajasthan's finest",
        body: [
          "Chand Baori at Abhaneri, near Jaipur, is the icon — thirteen storeys and some 3,500 steps in a near-perfect inverted pyramid. Panna Meena ka Kund, right by Amer in Jaipur, is smaller, easier to reach, and just as striking. Bundi, further south, is a whole town of stepwells, with the ornate Raniji ki Baori at its heart.",
          "Many sit a short detour off the standard Jaipur–Jodhpur–Udaipur loop, which means you can fold two or three into a Rajasthan trip without rerouting it.",
        ],
      },
      {
        heading: "How to visit with care",
        body: [
          "Stepwells are old, and many steps are steep, uneven, and unrailed. Wear proper shoes, watch children closely, and do not climb onto closed sections for a photograph — both for your safety and the structure's preservation.",
          "Several baoris are still tied to local ritual and memory, so treat them as heritage rather than props: no littering, no carving, and step back to let worshippers or locals through. The best souvenir is having understood what you were looking at.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a baori or stepwell?",
        answer:
          "A baori (stepwell) is a traditional water-harvesting structure, common in Rajasthan and Gujarat, that uses descending tiers of steps to reach groundwater far below the surface. They stored water through dry seasons and also served as cool community gathering places.",
      },
      {
        question: "Which are the best stepwells to visit in Rajasthan?",
        answer:
          "Chand Baori at Abhaneri near Jaipur is the most famous, with around 3,500 steps. Panna Meena ka Kund beside Amer Fort is easy to reach, and Bundi has several ornate baoris including Raniji ki Baori. Many lie just off the Jaipur–Jodhpur–Udaipur route.",
      },
      {
        question: "When is the best time to visit Rajasthan's stepwells?",
        answer:
          "October to March, when Rajasthan's weather is comfortable. Stepwells are open-air and the descents can be hot and tiring, so the cooler months make a visit far more pleasant.",
      },
    ],
  },
  {
    slug: "first-international-trip-planning-india",
    title: "Your First Trip Abroad from India: Passport, Visa and Money",
    dek: "A plain-language checklist for first-time Indian travellers — getting a passport, understanding visas, and handling foreign money without stress.",
    category: "travel-guides",
    region: "India and abroad",
    publishedAt: "2026-06-04",
    readingTime: "7 min read",
    difficulty: "Easy",
    terrain: "Documents, airports and first-arrival logistics",
    bestVehicle: "Not applicable",
    bestSeason: "Year-round planning",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/first-international-planning.jpg",
    imageAlt: "Indian passport, currency and planning tools laid out for a first international trip",
    tags: ["First international trip", "Passport", "Visa", "Travel guides", "Indian travellers"],
    sections: [
      {
        heading: "Start with the passport, early",
        body: [
          "Everything begins with a passport, and it is the one step you cannot rush at the end. Apply through the official Passport Seva portal, book an appointment at your nearest centre, and carry clean proof of identity and address. Allow several weeks, and remember that many countries require your passport to be valid for at least six months beyond your travel dates.",
          "If you already have a passport, check that expiry date now rather than a week before flying. Renewing in a hurry is stressful and sometimes impossible in time.",
        ],
      },
      {
        heading: "Understand the visa before you book",
        body: [
          "Visa rules decide where a first trip is easy. Some countries offer visa-on-arrival or e-visas for Indian passport holders, others need an application weeks in advance, and the rules change, so always check the official source for your destination before you commit to flights.",
          "For an easy start, look at destinations with simple e-visa or visa-on-arrival processes and short flights. Apply early, keep digital and printed copies of every approval, and never book non-refundable flights before you are confident the visa will come through.",
        ],
      },
      {
        heading: "Money, documents, and arrival",
        body: [
          "Carry money in more than one form: a forex card for most spending, a little local currency in cash for your first day, and a backup card kept separately. Tell your bank you are travelling so cards are not blocked, and note that airport exchange counters usually offer the worst rates.",
          "Before you fly, take photos of your passport, visa, tickets, and insurance, and email them to yourself. Buy travel insurance — it is cheap and occasionally essential. And plan your very first arrival in detail: how you will reach your stay, a working way to get online, and enough local cash to get moving. A calm first few hours sets the tone for the whole trip.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I get a passport in India for my first trip?",
        answer:
          "Apply online through the official Passport Seva portal, book an appointment at your nearest Passport Seva Kendra, and bring valid proof of identity and address. Apply several weeks ahead, and make sure your passport will be valid for at least six months beyond your travel dates.",
      },
      {
        question: "Which countries are easiest for a first trip from India?",
        answer:
          "Destinations with simple e-visa or visa-on-arrival processes and short flights are the easiest first trips — Thailand, Vietnam, Sri Lanka, Singapore, and the UAE are popular choices. Always confirm the current visa rule for your passport before booking.",
      },
      {
        question: "What is the best way to carry money abroad?",
        answer:
          "Carry a mix: a forex card for most spending, some local currency in cash for your first day, and a backup card stored separately. Inform your bank that you are travelling, and avoid exchanging large amounts at airport counters, which usually have poor rates.",
      },
      {
        question: "Do I need travel insurance for my first international trip?",
        answer:
          "Yes. Travel insurance is inexpensive and covers medical emergencies, trip cancellations, and lost documents or baggage. Some countries also require proof of insurance for entry, so buy it before you travel and carry a copy.",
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
  "Kerala temple etiquette guide",
  "Himalayan trek packing list",
  "Northeast permits and ILP guide",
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

export type SearchResult = {
  type: "article" | "destination" | "category";
  title: string;
  description: string;
  href: string;
};

// Lightweight client-and-server-safe content search over articles,
// destinations, and categories. Every term in the query must match somewhere;
// results are ranked by where the terms appear (title matches outrank body).
export function searchContent(query: string): SearchResult[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  function score(fields: { text: string; weight: number }[]): number {
    let total = 0;
    for (const term of terms) {
      let best = 0;
      for (const field of fields) {
        if (field.text.toLowerCase().includes(term)) {
          best = Math.max(best, field.weight);
        }
      }
      // Require every term to match at least one field.
      if (best === 0) return 0;
      total += best;
    }
    return total;
  }

  const scored: (SearchResult & { score: number })[] = [];

  for (const article of articles) {
    const s = score([
      { text: article.title, weight: 5 },
      { text: article.dek, weight: 3 },
      { text: article.tags.join(" "), weight: 3 },
      { text: article.region, weight: 2 },
      { text: article.category, weight: 1 },
      { text: article.sections.map((section) => section.heading).join(" "), weight: 1 },
    ]);
    if (s > 0) {
      scored.push({
        score: s,
        type: "article",
        title: article.title,
        description: article.dek,
        href: `/blog/${article.slug}`,
      });
    }
  }

  for (const destination of destinations) {
    const s = score([
      { text: destination.title, weight: 5 },
      { text: destination.eyebrow, weight: 3 },
      { text: destination.description, weight: 3 },
      { text: destination.highlights.join(" "), weight: 2 },
    ]);
    if (s > 0) {
      scored.push({
        score: s,
        type: "destination",
        title: destination.title,
        description: destination.description,
        href: `/destinations/${destination.slug}`,
      });
    }
  }

  for (const category of categories) {
    const s = score([
      { text: category.title, weight: 5 },
      { text: category.navTitle, weight: 3 },
      { text: category.description, weight: 2 },
    ]);
    if (s > 0) {
      scored.push({
        score: s,
        type: "category",
        title: category.title,
        description: category.description,
        href: category.href,
      });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .map((entry): SearchResult => ({
      type: entry.type,
      title: entry.title,
      description: entry.description,
      href: entry.href,
    }));
}

// Related articles ranked by shared tags, then category and destination.
// Used for internal linking on article pages (better for readers and SEO than
// a plain same-category list).
export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = articles.find((article) => article.slug === slug);
  if (!current) return [];

  const currentTags = new Set(current.tags);

  return articles
    .filter((article) => article.slug !== slug)
    .map((article) => {
      const tagOverlap = article.tags.filter((tag) => currentTags.has(tag)).length;
      const sameCategory = article.category === current.category ? 1 : 0;
      const sameDestination =
        current.destination && article.destination === current.destination ? 1 : 0;
      return { article, score: tagOverlap * 2 + sameCategory + sameDestination };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.article);
}
