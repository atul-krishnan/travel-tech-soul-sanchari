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

export type ArticlePlanningSnapshot = {
  bestFor: string;
  avoidIf: string;
  idealDuration: string;
  bestSeason: string;
  budget: string;
  transport: string;
  decision: string;
  nextSteps: string[];
};

export type ResourceGuide = {
  slug: string;
  title: string;
  aliases?: string[];
  deck: string;
  status: "ready" | "draft";
  category: "Packing" | "Documents" | "Budget" | "Etiquette" | "Creator" | "Permits";
  updatedAt: string;
  bestFor: string;
  timeToUse: string;
  sections: {
    heading: string;
    items: string[];
  }[];
  relatedArticleSlugs: string[];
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

export const destinations = [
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
];

export const articlePlanningSnapshots: Record<string, ArticlePlanningSnapshot> = {
  "mahabaleshwar-in-monsoon": {
    bestFor: "Mumbai or Pune travellers who want a slow 2-day monsoon hill break.",
    avoidIf: "You need clear viewpoints, dry walks, or late-night ghat driving.",
    idealDuration: "2 days, 1 night; add one night if travelling with family.",
    bestSeason: "June to September for mist and rain; October for easier roads.",
    budget: "INR 6,000-14,000 per person excluding shopping, depending on stay quality.",
    transport: "Self-drive car is easiest; motorcycle only with rain gear and rested riders.",
    decision: "Go for atmosphere, food, forest roads, and slow movement, not a viewpoint checklist.",
    nextSteps: [
      "Leave early enough to avoid night ghats.",
      "Keep Panchgani as a flexible detour, not a fixed target.",
      "Pack dry bags, warm layers, and shoes with grip.",
    ],
  },
  "maharashtra-road-trips-for-weekends": {
    bestFor: "Drivers and riders choosing a realistic long-weekend route from Mumbai or Pune.",
    avoidIf: "You want to cover forts, coast, lakes, and ghats in one rushed loop.",
    idealDuration: "2-3 days for one route mood; 4 days only if adding a coast or fort extension.",
    bestSeason: "Monsoon for ghats, winter for forts and coast, summer only with early starts.",
    budget: "INR 5,000-18,000 per person depending on distance, tolls, stay, and fuel split.",
    transport: "Car, touring bike, or ADV motorcycle; avoid remote detours on weak tyres.",
    decision: "Choose one mood first: ghats, forts, coast, temple towns, or food roads.",
    nextSteps: [
      "Pick one base and two major stops.",
      "Mark fuel before ghats or coastal detours.",
      "Check rain, closures, and return traffic before committing.",
    ],
  },
  "indian-forts-cultural-travel-guide": {
    bestFor: "Travellers who want forts to feel meaningful beyond photos and viewpoints.",
    avoidIf: "You are looking only for a picnic stop or a quick drone-style photo session.",
    idealDuration: "Half day for small forts; full day for large hill forts with approach walks.",
    bestSeason: "Winter and post-monsoon for safer walking; monsoon only with caution.",
    budget: "INR 500-3,000 per person for local transport, guide, food, and entry where applicable.",
    transport: "Any vehicle plus walking shoes; local guides add real context.",
    decision: "A fort visit becomes better when you read water, gates, routes, and memory together.",
    nextSteps: [
      "Read the fort's route role before visiting.",
      "Carry water and avoid exposed ramparts in harsh weather.",
      "Spend locally and leave shrines and ruins undisturbed.",
    ],
  },
  "indian-cultural-travel-without-tokenism": {
    bestFor: "Creators and travellers who want to experience living culture respectfully.",
    avoidIf: "You want culture only as a backdrop for portraits or generic reels.",
    idealDuration: "Slow half-day minimum; full day if attending rituals, markets, or walks.",
    bestSeason: "Depends on the tradition; confirm local calendars before booking around events.",
    budget: "INR 500-5,000 per person for local guides, workshops, meals, and ethical purchases.",
    transport: "Walk, public transport, or a local guide-led route.",
    decision: "If the visit does not help you behave better, understand more, or spend thoughtfully, it is too shallow.",
    nextSteps: [
      "Ask what is welcome before photographing.",
      "Pay for guides, crafts, meals, and access fairly.",
      "Write down what you do not know instead of pretending certainty.",
    ],
  },
  "first-international-trips-for-indian-travellers": {
    bestFor: "Indian travellers choosing a first abroad trip with manageable friction.",
    avoidIf: "You want the cheapest possible country without caring about visa, food, or arrival stress.",
    idealDuration: "5-7 days for Southeast Asia or Dubai; 8-12 days for longer Europe-style trips.",
    bestSeason: "Choose by destination, but avoid peak heat, festival crowds, and school-holiday price spikes.",
    budget: "INR 45,000-1,50,000 per person depending on flights, visa, city, and comfort level.",
    transport: "Direct flights where possible, airport transfers on arrival, then public transport or taxis.",
    decision: "Choose ease before distance: visa clarity, food comfort, transport, safety, and first-day confidence.",
    nextSteps: [
      "Shortlist by visa process and flight cost from your city.",
      "Keep a first-day plan with airport transfer and nearby food.",
      "Buy travel insurance before the final payment window.",
    ],
  },
  "motorcycle-monsoon-travel-checklist": {
    bestFor: "Experienced riders planning short Western Ghats rides in rain.",
    avoidIf: "Your tyres, brakes, visor, rain gear, or group discipline are not ready.",
    idealDuration: "One wet day or a 2-day ride with a conservative return buffer.",
    bestSeason: "Early or late monsoon is easier; peak monsoon needs stricter turn-back rules.",
    budget: "INR 2,500-8,000 per rider for fuel, food, stay, rain gear gaps, and minor prep.",
    transport: "Rain-ready motorcycle with reliable tyres, brakes, lights, and luggage protection.",
    decision: "A successful rain ride is one where you skip danger early enough to ride home well.",
    nextSteps: [
      "Inspect tyres, brakes, lights, chain, and luggage waterproofing.",
      "Plan exits before ghats, not inside them.",
      "Stop when fog, cold fatigue, or water crossings worsen.",
    ],
  },
  "travel-guide-template-indian-destinations": {
    bestFor: "Travellers turning a vague India trip idea into a plan they can book.",
    avoidIf: "You want a viral list without checking logistics, season, or local context.",
    idealDuration: "30-45 minutes of planning before booking, then refine during the week before travel.",
    bestSeason: "Use the template before every trip; season is one of the first decisions.",
    budget: "Works for any budget once transport, stay, food, permits, and buffers are written down.",
    transport: "Depends on destination; compare the first and last-mile options before choosing.",
    decision: "A written plan beats a folder of half-saved links.",
    nextSteps: [
      "Answer the same ten planning questions.",
      "Add budget and transport notes before booking stays.",
      "Keep one weather or fatigue backup for each day.",
    ],
  },
  "video-story-template-road-trip": {
    bestFor: "Viewers who want a cinematic road-trip video translated into a usable plan.",
    avoidIf: "You expect the video alone to provide fuel, timing, stops, and route warnings.",
    idealDuration: "Use the companion page while planning, then save it for the route day.",
    bestSeason: "Depends on the route; companion pages should call out the filming season clearly.",
    budget: "Varies by route; the page should separate fuel, tolls, stay, food, and gear.",
    transport: "Camera, notes app, GPS map, and the vehicle used in the route.",
    decision: "The video should inspire; the page should make the route followable.",
    nextSteps: [
      "Watch once for the story.",
      "Use timestamps and stops to build your route.",
      "Read the skipped or difficult parts before copying the trip.",
    ],
  },
  "theyyam-ritual-art-north-kerala": {
    bestFor: "Cultural travellers who want to attend Theyyam respectfully in North Kerala.",
    avoidIf: "You want a staged performance, guaranteed schedule, or photo-first experience.",
    idealDuration: "2-3 nights in Kannur or Kasaragod to allow shrine-calendar uncertainty.",
    bestSeason: "Roughly October or November to April or May, depending on shrine calendars.",
    budget: "INR 6,000-20,000 per person for homestay, local host, transfers, meals, and buffers.",
    transport: "Car or two-wheeler with a local host; many performances run late or before dawn.",
    decision: "Attend only where visitors are welcome, and let devotees lead the space.",
    nextSteps: [
      "Book through a local host who knows current shrine calendars.",
      "Carry modest clothing and avoid flash photography.",
      "Keep the next morning light because performances can run overnight.",
    ],
  },
  "kerala-temples-slow-travel-guide": {
    bestFor: "Travellers planning temple visits around ritual rhythm, dress codes, and architecture.",
    avoidIf: "You want every temple to behave like a monument or photo stop.",
    idealDuration: "One careful temple visit in a morning or evening; more if pairing with nearby food and craft.",
    bestSeason: "Winter and festival windows are rewarding, but timings and entry rules matter more.",
    budget: "INR 500-4,000 per person for transport, offerings, meals, and local guide support.",
    transport: "Car, KSRTC buses, auto, or two-wheeler for short hops.",
    decision: "Check dress, entry, and timing before travel; many temples close in the afternoon.",
    nextSteps: [
      "Confirm dress code and whether non-Hindus can enter.",
      "Plan around morning or evening darshan.",
      "Keep phones away where photography is prohibited.",
    ],
  },
  "treks-around-manali-beginner-guide": {
    bestFor: "First-time Manali trekkers choosing a trail without overestimating altitude readiness.",
    avoidIf: "You are arriving and climbing high the same day, or ignoring weather windows.",
    idealDuration: "3-5 days including acclimatisation; longer for Hampta Pass or Bhrigu Lake.",
    bestSeason: "Late May-June and September-mid October for most beginner-to-moderate trails.",
    budget: "INR 8,000-30,000 per person depending on guide, gear, stay, transport, and trail.",
    transport: "Bus or cab to Manali, local cab/shared transport to trailheads, then on foot.",
    decision: "Spend one day acclimatising before committing to higher routes.",
    nextSteps: [
      "Begin with Jogini Falls or Lamadugh before high trails.",
      "Use registered guides beyond day walks.",
      "Leave an itinerary with your stay before losing signal.",
    ],
  },
  "northeast-india-first-trip-guide": {
    bestFor: "Indian travellers planning a first Northeast trip without rushing seven states.",
    avoidIf: "You want to cover the whole region in one short vacation.",
    idealDuration: "7-10 days for Assam plus Meghalaya; longer if adding Arunachal or Nagaland.",
    bestSeason: "October to April for easier roads; monsoon only if you accept landslide risk and delays.",
    budget: "INR 25,000-80,000 per person depending on flights, cabs, permits, and state choices.",
    transport: "Fly or train to Guwahati, then shared Sumo, hired cab, or careful self-drive.",
    decision: "Choose one regional pairing and build buffer days for roads, permits, and weather.",
    nextSteps: [
      "Check ILP rules for each state before booking.",
      "Carry printed ID and permit copies.",
      "Do not stack long hill-road transfers on consecutive days.",
    ],
  },
};

export const resourceGuides: ResourceGuide[] = [
  {
    slug: "monsoon-packing-checklist",
    title: "Monsoon packing checklist",
    aliases: ["Monsoon Road Trip Packing Checklist"],
    deck: "A field-ready packing list for wet roads, foggy viewpoints, damp stays, and electronics that need to survive the rain.",
    status: "ready",
    category: "Packing",
    updatedAt: "2026-06-04",
    bestFor: "Mahabaleshwar, Western Ghats, Kerala, and any Indian trip where rain can change the day.",
    timeToUse: "Use it while packing, then check it again before leaving home.",
    sections: [
      {
        heading: "Rain protection",
        items: [
          "Light rain jacket or poncho that works while walking.",
          "Dry bag or zip pouches for phone, wallet, power bank, and camera batteries.",
          "Small umbrella for markets and food stops.",
          "Extra socks in a sealed pouch.",
        ],
      },
      {
        heading: "Road and stay comfort",
        items: [
          "Shoes or sandals with reliable grip.",
          "Warm layer for hill stations and wet motorcycle halts.",
          "Microfiber towel and plastic laundry bag for wet clothes.",
          "Torch or headlamp for power cuts and foggy parking areas.",
        ],
      },
      {
        heading: "Safety checks",
        items: [
          "Offline maps for the main route and backup exit.",
          "Medicines, motion-sickness tablets, and a basic first-aid pouch.",
          "Avoid packing to the limit; wet gear needs space and airflow.",
        ],
      },
    ],
    relatedArticleSlugs: ["mahabaleshwar-in-monsoon", "motorcycle-monsoon-travel-checklist"],
  },
  {
    slug: "first-international-trip-document-checklist",
    title: "First international trip document checklist",
    deck: "A simple document stack for Indian travellers taking their first trip abroad, from passport validity to arrival backups.",
    status: "ready",
    category: "Documents",
    updatedAt: "2026-06-04",
    bestFor: "First-time Indian travellers comparing visa-friendly countries and short international breaks.",
    timeToUse: "Start 30-45 days before travel, then recheck 72 hours before departure.",
    sections: [
      {
        heading: "Before booking",
        items: [
          "Passport with at least six months validity beyond return date.",
          "Visa or e-visa requirement checked for your exact passport and route.",
          "Name match across passport, flight, hotel, and insurance documents.",
          "International card or forex plan confirmed before final payment.",
        ],
      },
      {
        heading: "Print and save offline",
        items: [
          "Passport scan, visa approval, flight tickets, hotel address, and insurance policy.",
          "Return ticket and proof of funds where immigration may ask.",
          "Emergency contacts, embassy/consulate details, and hotel phone number.",
          "Offline maps from airport to first stay.",
        ],
      },
      {
        heading: "Arrival confidence",
        items: [
          "First-day transport booked or clearly understood.",
          "Local SIM/eSIM plan or roaming pack decided.",
          "Small amount of local currency for airport transport and food.",
        ],
      },
    ],
    relatedArticleSlugs: ["first-international-trips-for-indian-travellers"],
  },
  {
    slug: "weekend-road-trip-budget-sheet",
    title: "Weekend road-trip budget sheet",
    deck: "A quick budget model for fuel, tolls, stays, meals, parking, entry fees, and the buffer most trips forget.",
    status: "ready",
    category: "Budget",
    updatedAt: "2026-06-04",
    bestFor: "Car and motorcycle trips from Mumbai, Pune, Bengaluru, Kochi, Delhi, or any city with long-weekend routes.",
    timeToUse: "Use it before inviting the group, so everyone understands the real per-person cost.",
    sections: [
      {
        heading: "Core costs",
        items: [
          "Fuel: total kilometres divided by mileage, then multiplied by current fuel price.",
          "Tolls and parking: check both outbound and return routes.",
          "Stay: room cost plus taxes, split by the actual number of people sharing.",
          "Meals: highway breakfast, destination meals, snacks, tea stops, and bottled water.",
        ],
      },
      {
        heading: "Often missed",
        items: [
          "Entry fees, guide fees, ropeways, boats, or local transfers.",
          "Rain gear, puncture repair, chain lube, or last-minute vehicle prep.",
          "Driver/rider fatigue buffer: an extra meal or half-day stay if return gets delayed.",
        ],
      },
      {
        heading: "Group clarity",
        items: [
          "Agree whether fuel and tolls are split equally or by vehicle.",
          "Keep a shared note for payments instead of settling from memory.",
          "Add a 10-15 percent buffer before quoting the final per-person estimate.",
        ],
      },
    ],
    relatedArticleSlugs: ["maharashtra-road-trips-for-weekends", "mahabaleshwar-in-monsoon"],
  },
  {
    slug: "fort-visit-etiquette-guide",
    title: "Fort visit etiquette guide",
    aliases: ["Fort Visit Etiquette Cheat Sheet"],
    deck: "A practical respect guide for Indian forts: shrines, water systems, local memory, exposed edges, and fragile ruins.",
    status: "ready",
    category: "Etiquette",
    updatedAt: "2026-06-04",
    bestFor: "Travellers visiting Maharashtra, Rajasthan, Karnataka, or any Indian fort with living memory and fragile structures.",
    timeToUse: "Read it the night before the visit and again before entering the fort.",
    sections: [
      {
        heading: "Respect the site",
        items: [
          "Do not carve names, move stones, climb weak walls, or play loud music.",
          "Treat shrines as active spaces unless clearly abandoned.",
          "Carry back every wrapper and bottle you take in.",
        ],
      },
      {
        heading: "Read the fort better",
        items: [
          "Look for water tanks, gate turns, guard positions, granaries, and route control.",
          "Ask what local people call the place, not only what the signboard says.",
          "Notice restoration work and avoid fragile sections.",
        ],
      },
      {
        heading: "Safety",
        items: [
          "Avoid exposed ramparts in strong wind, rain, or low visibility.",
          "Carry water, sun protection, and shoes with grip.",
          "Do not chase edge photos or drone shots where people are praying or walking.",
        ],
      },
    ],
    relatedArticleSlugs: ["indian-forts-cultural-travel-guide"],
  },
  {
    slug: "kerala-temple-etiquette-guide",
    title: "Kerala temple etiquette guide",
    deck: "Dress, timing, photography, entry rules, and ritual behaviour for slower temple travel in Kerala.",
    status: "ready",
    category: "Etiquette",
    updatedAt: "2026-06-04",
    bestFor: "Travellers visiting Kerala temples, temple towns, and ritual spaces for the first time.",
    timeToUse: "Use it before choosing temples and again before leaving the stay.",
    sections: [
      {
        heading: "Before you go",
        items: [
          "Check dress code, entry restrictions, and afternoon closing times.",
          "Carry cash for offerings, footwear counters, and small local purchases.",
          "Avoid leather items where discouraged.",
        ],
      },
      {
        heading: "Inside the temple",
        items: [
          "Keep your voice low and follow the clockwise flow where used.",
          "Put phones away where photography is prohibited.",
          "Do not block devotees for photos or reels.",
        ],
      },
      {
        heading: "Travel better",
        items: [
          "Pair the visit with local food, flower sellers, temple tanks, or craft streets.",
          "Ask before documenting rituals or people.",
          "Let the temple remain a living place of worship, not just a stop on an itinerary.",
        ],
      },
    ],
    relatedArticleSlugs: ["kerala-temples-slow-travel-guide", "theyyam-ritual-art-north-kerala"],
  },
  {
    slug: "northeast-permits-and-ilp-guide",
    title: "Northeast permits and ILP guide",
    deck: "A planning checklist for Indian travellers dealing with Inner Line Permits, printed IDs, border areas, and buffer days.",
    status: "ready",
    category: "Permits",
    updatedAt: "2026-06-04",
    bestFor: "First Northeast trips that may include Arunachal Pradesh, Nagaland, Mizoram, Manipur, or border regions.",
    timeToUse: "Use it before booking flights and again before entering each state.",
    sections: [
      {
        heading: "Permit planning",
        items: [
          "Check the exact state and district requirement, not just the destination name.",
          "Apply online where possible and carry printed copies.",
          "Keep multiple ID copies and passport-size photos if the route is remote.",
        ],
      },
      {
        heading: "Route buffers",
        items: [
          "Add one buffer day if crossing states or entering high hill roads.",
          "Do not schedule permit pickup and a long transfer on the same tight day.",
          "Confirm local transport availability during festivals and bad weather.",
        ],
      },
      {
        heading: "Responsible movement",
        items: [
          "Respect photography restrictions near borders, bridges, and military areas.",
          "Ask locally before entering village spaces or ritual sites.",
          "Use local stays and drivers where possible; they understand current road realities.",
        ],
      },
    ],
    relatedArticleSlugs: ["northeast-india-first-trip-guide"],
  },
];

export const resources = resourceGuides.map((resource) => resource.title);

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

export function getArticlePlanningSnapshot(slug: string) {
  return articlePlanningSnapshots[slug];
}

export function getResourceGuide(slug: string) {
  return resourceGuides.find((resource) => resource.slug === slug);
}

export function getResourceGuideByTitle(title?: string) {
  if (!title) return undefined;

  const normalizedTitle = title.toLowerCase();

  return resourceGuides.find((resource) => {
    const names = [resource.title, resource.slug, ...(resource.aliases ?? [])];
    return names.some((name) => name.toLowerCase() === normalizedTitle);
  });
}
