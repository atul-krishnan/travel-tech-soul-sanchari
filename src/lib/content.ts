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
  {
    slug: "kerala",
    title: "Kerala",
    eyebrow: "Backwaters, temples and ritual art",
    description:
      "Temple towns, Theyyam season in the north, backwater routes, spice hills, and a green coastline made for slow travel.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Calm blue water along a tropical coastline",
    highlights: ["Theyyam season", "Temple towns", "Backwaters"],
  },
  {
    slug: "manali",
    title: "Manali",
    eyebrow: "Himalayan trails and mountain towns",
    description:
      "Pine forests, alpine meadows, and high passes — a base for treks that range from easy day walks to demanding climbs.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Wide Himalayan mountain valley under open sky",
    highlights: ["Beginner treks", "High passes", "Acclimatisation"],
  },
  {
    slug: "northeast-india",
    title: "Northeast India",
    eyebrow: "The Seven Sisters and the eastern hills",
    description:
      "Living root bridges, high-altitude lakes, river valleys, and slow hill roads across some of India's greenest, least-rushed states.",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1400&q=80",
    imageAlt: "Lush green forested hills fading into mist",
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
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A road leading through mountains",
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
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "A coastline with blue water and sand",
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
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Warm light on intricate South Indian temple architecture",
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
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "South Indian temple gopuram in soft morning light",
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
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Wide Himalayan valley with meadows and distant peaks",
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
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Mountain road winding through green hills",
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
