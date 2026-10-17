export const site = {
  name: "Soul Sanchari",
  domain: "https://soulsanchari.com",
  tagline: "Travel deeper into roads, cultures and stories.",
  description:
    "A cinematic Indian travel media brand for cultural travel, road trips, monsoon journeys, heritage stories, and first international trips for Indian travellers.",
  email: "soulsanchari@gmail.com",
  whatsapp: {
    number: "917994156854",
    label: "+91 79941 56854",
    href: "https://wa.me/917994156854?text=Hi%20Soul%20Sanchari%2C%20I%27d%20like%20to%20connect.",
  },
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
  // Set when an article is substantially revised; feeds dateModified in the
  // Article structured data and lastModified in the sitemap.
  updatedAt?: string;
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
    image: "/images/rajasthan-stepwell.jpg",
    imageAlt: "Symmetric stone steps descending into a historic Rajasthan stepwell",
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
  {
    slug: "spiti",
    title: "Spiti Valley",
    eyebrow: "High Himalayan cold desert",
    description:
      "Monasteries above 4,000 m, river crossings, fossil villages, and one of India's most demanding and rewarding mountain road trips.",
    image: "/images/spiti-valley-road.jpg",
    imageAlt: "High mountain road cutting through Spiti Valley's cold desert landscape",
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
    image: "/images/ladakh-high-pass-road.jpg",
    imageAlt: "Ladakh high-pass road with prayer flags and cold desert mountains",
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
    image: "/images/thailand-temple-market.jpg",
    imageAlt: "Thai temple market scene with street food and warm evening light",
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
    image: "/images/vietnam-lantern-riverside.jpg",
    imageAlt: "Lantern-lit riverside street in Vietnam at dusk",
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
  {
    slug: "sri-lanka",
    title: "Sri Lanka",
    eyebrow: "Close, green and familiar",
    description:
      "Tea hills, ancient cities, train rides, and a south coast of beaches — a short hop from India with familiar food and an easy pace.",
    image: "/images/sri-lanka-hill-train.jpg",
    imageAlt: "Blue train crossing Sri Lanka's misty tea country hills",
    highlights: ["ETA online", "Hill-country train", "Beaches and ruins"],
    bestTime:
      "December to March for the west and south coasts and hill country; April to September suits the east coast.",
    howToReach:
      "Short direct flights to Colombo from many Indian cities (often under 1.5 hours from the south). An online ETA is required for Indian travellers — confirm the current process.",
    gettingAround:
      "The scenic Kandy–Ella hill train is a highlight; otherwise hired cars with drivers and tuk-tuks make getting around easy.",
    budget:
      "A week runs roughly ₹40,000–70,000 per person including flights, mid-range stays, food, and transport.",
    itinerary: [
      { day: "Days 1–2", detail: "Colombo and the cultural triangle: Sigiriya and Dambulla." },
      { day: "Days 3–4", detail: "Kandy, then the famous hill train to Ella through the tea country." },
      { day: "Days 5–7", detail: "South coast: Galle fort, beaches, and whale watching off Mirissa." },
    ],
  },
  {
    slug: "singapore",
    title: "Singapore",
    eyebrow: "An easy, polished first trip",
    description:
      "Clean, safe, and effortless to navigate — gardens, hawker food, Little India, and a city that works perfectly for nervous first-timers.",
    image: "/images/singapore-marina-bay.jpg",
    imageAlt: "Singapore Marina Bay waterfront and Gardens by the Bay at blue hour",
    highlights: ["Easy transit", "Hawker food", "Family friendly"],
    bestTime:
      "Year-round, though February to April is slightly drier. Expect warm, humid weather and short tropical showers any time.",
    howToReach:
      "Frequent direct flights to Changi from across India (around 4–5.5 hours). Indian travellers need a visa in advance — confirm the current e-visa process.",
    gettingAround:
      "The MRT metro is cheap, fast, and reaches almost everywhere. Buy an EZ-Link or tourist pass on arrival.",
    budget:
      "Singapore is pricier than its neighbours: budget roughly ₹70,000–1,20,000 per person for a week, less if you eat at hawker centres.",
    itinerary: [
      { day: "Day 1", detail: "Gardens by the Bay, Marina Bay, and the evening light show." },
      { day: "Day 2", detail: "Little India, Chinatown, and Kampong Glam for food and culture." },
      { day: "Day 3", detail: "Sentosa, the zoo, or a day trip — easy add-ons for families." },
    ],
  },
  {
    slug: "dubai",
    title: "Dubai",
    eyebrow: "Short hop, big variety",
    description:
      "Desert and skyline, souks and malls, easy Indian food everywhere — a quick, well-connected first trip that suits families and first-timers.",
    image: "/images/dubai-creek-souks.jpg",
    imageAlt: "Dubai Creek at golden hour with souks, abra boats and skyline",
    highlights: ["Visa on arrival options", "Desert safari", "Family friendly"],
    bestTime:
      "November to March for pleasant weather. Avoid June to August, when summer heat is extreme.",
    howToReach:
      "Very frequent direct flights from most Indian cities (around 3–3.5 hours). Indian passport holders have straightforward visa options — confirm the current rule.",
    gettingAround:
      "The Metro covers the main sights; taxis and ride-hailing are cheap and plentiful for everything else.",
    budget:
      "A 4–5 day trip runs roughly ₹50,000–1,00,000 per person depending on hotels and activities.",
    itinerary: [
      { day: "Day 1", detail: "Old Dubai: the creek, gold and spice souks, and an abra boat ride." },
      { day: "Day 2", detail: "Burj Khalifa, Dubai Mall, and the fountain show." },
      { day: "Days 3–4", detail: "A desert safari, the beaches, and a day trip to Abu Dhabi." },
    ],
  },
  {
    slug: "bali",
    title: "Bali",
    eyebrow: "Temples, rice fields and surf",
    description:
      "Rice terraces, temple culture, volcano sunrises, and beach towns — a famously easy and value-rich introduction to long-haul travel.",
    image: "/images/bali-rice-temple.jpg",
    imageAlt: "Balinese temple gate overlooking green rice terraces near Ubud",
    highlights: ["Visa on arrival", "Rice terraces", "Beach towns"],
    bestTime:
      "April to October is the dry season and the best time to visit. November to March is wetter but greener and quieter.",
    howToReach:
      "One-stop flights to Denpasar from most Indian cities. Indonesia offers visa-on-arrival for Indian travellers — confirm the current fee and process.",
    gettingAround:
      "Hire a private driver for day trips; scooters are popular but only for confident riders with the right licence and insurance.",
    budget:
      "A week runs roughly ₹55,000–95,000 per person including flights, stays, food, and a driver for sightseeing.",
    itinerary: [
      { day: "Days 1–2", detail: "Ubud: rice terraces, temples, art markets, and the monkey forest." },
      { day: "Days 3–4", detail: "A Mount Batur sunrise hike and the waterfalls of the centre." },
      { day: "Days 5–7", detail: "Beach time in Seminyak, Uluwatu, or the Nusa islands." },
    ],
  },
  {
    slug: "uttarakhand",
    title: "Uttarakhand",
    eyebrow: "Himalayan valleys and pilgrim roads",
    description:
      "Flower valleys, glacial sources, pilgrim towns, and forested foothills — a Himalayan state for treks, road trips, and slow mountain time.",
    image: "/images/uttarakhand-valley-flowers.jpg",
    imageAlt: "Misty Uttarakhand Himalayan valley trail lined with monsoon wildflowers",
    highlights: ["Valley of Flowers", "Char Dham roads", "Forest foothills"],
    bestTime:
      "July to early September for the Valley of Flowers in bloom; April to June and October for clear trekking and road trips.",
    howToReach:
      "Dehradun has the nearest airport and railhead; the hills are then several hours of mountain driving away. Rishikesh and Haridwar are the usual gateways.",
    gettingAround:
      "Shared jeeps and buses connect hill towns; a hired car or self-drive gives the most flexibility on the winding roads.",
    budget:
      "A week of hill travel runs roughly ₹15,000–30,000 per person depending on treks, permits, and stays.",
    itinerary: [
      { day: "Days 1–2", detail: "Rishikesh, then drive to Joshimath or Govindghat, gaining height gently." },
      { day: "Days 3–4", detail: "Trek to Ghangaria and the Valley of Flowers in bloom." },
      { day: "Days 5–6", detail: "Auli's meadows or a return via Devprayag and the river confluences." },
    ],
  },
  {
    slug: "coorg",
    title: "Coorg",
    eyebrow: "Coffee hills of the Western Ghats",
    description:
      "Misty coffee estates, spice plantations, forest streams, and easy ghat drives — Karnataka's green hill country, made for slow weekends.",
    image: "/images/coorg-coffee-estate-road.jpg",
    imageAlt: "Wet coffee estate road curving through misty Coorg plantations",
    highlights: ["Coffee estates", "Monsoon greenery", "Easy ghat drives"],
    bestTime:
      "October to March for clear, cool weather; June to September for full monsoon green (and heavier rain).",
    howToReach:
      "About 250 km from Bengaluru (5–6 hours) and 135 km from Mysuru. Nearest airports are Mysuru and Mangaluru; the railhead is Mysuru.",
    gettingAround:
      "A car or two-wheeler is best for the scattered estates and viewpoints. Local taxis run fixed sightseeing routes.",
    budget:
      "A relaxed weekend for two runs roughly ₹10,000–20,000 including a homestay, fuel, and food.",
    itinerary: [
      { day: "Day 1", detail: "Madikeri: Raja's Seat sunset, Abbey Falls, and a coffee-estate homestay." },
      { day: "Day 2", detail: "Dubare elephant camp, the Cauvery at Nisargadhama, and a spice-plantation walk." },
    ],
  },
  {
    slug: "goa",
    title: "Goa",
    eyebrow: "Beaches, heritage and coastal roads",
    description:
      "Portuguese churches, red-laterite villages, spice farms in the interior, and a coastline that rewards those who explore beyond the beach-shack strip. Goa is richer for slow travellers than its party reputation suggests.",
    image: "/images/goa-heritage-lanes.jpg",
    imageAlt: "Colorful Portuguese-era houses and a white church on a quiet Goan heritage lane",
    highlights: ["Old Goa churches", "Spice farms", "Coastal drives"],
    bestTime:
      "November to February for dry, comfortable weather and a lively atmosphere. The monsoon (June to September) is lush, quiet, and cheap — many shacks close, but the green interior is at its best.",
    howToReach:
      "Goa Dabolim airport (GOI) has direct flights from most Indian cities; the new Mopa airport (GOX) covers the north. The Konkan Railway connects Goa to Mumbai, Mangaluru, and Kerala.",
    gettingAround:
      "A two-wheeler — scooter or motorcycle — is the best way to move around Goa. Hire from reputable shops in Panaji or Mapusa; carry your licence. Taxis are metered but costly for short hops.",
    budget:
      "A relaxed week for one runs roughly ₹18,000–35,000 including stays, food, bike hire, and local travel. Budget guesthouses in the north cost ₹800–1,500 per night in season.",
    itinerary: [
      { day: "Day 1", detail: "Arrive in Panaji: the Latin Quarter of Fontainhas, the Church of Our Lady of the Immaculate Conception, and a Goan thali dinner." },
      { day: "Day 2", detail: "Old Goa — the Basilica of Bom Jesus and Sé Cathedral early morning — then a spice farm near Ponda in the afternoon." },
      { day: "Day 3", detail: "Ride the northern beaches — Vagator, Morjim, and Arambol — with a sunset stop on the cliffs above Vagator." },
    ],
  },
  {
    slug: "meghalaya",
    title: "Meghalaya",
    eyebrow: "Cloud forests and living root bridges",
    description:
      "One of the wettest places on earth, with living root bridges grown over centuries, waterfalls that drop into green gorges, and a plateau culture that is distinct from mainland India in food, music, and pace.",
    image: "/images/northeast-root-bridge.jpg",
    imageAlt: "Living root bridge over a stream in a misty Meghalaya forest",
    highlights: ["Living root bridges", "Cherrapunji waterfalls", "Shillong plateau"],
    bestTime:
      "October to May for manageable rain and clear views. The monsoon (June to September) brings the heaviest rainfall in the world to Cherrapunji — spectacular but wet.",
    howToReach:
      "Fly to Guwahati (GAU) — the main gateway — then drive roughly 2.5 hours to Shillong on NH6. No Inner Line Permit is required for Indian citizens visiting Meghalaya.",
    gettingAround:
      "Shared sumo jeeps and local buses connect Shillong with Cherrapunji and Mawlynnong. A hired cab gives more flexibility for the scattered viewpoints and village trails.",
    budget:
      "A five-day trip from Guwahati runs roughly ₹15,000–25,000 per person including stays, food, and local transport. The trek to the root bridges charges a small local entry fee.",
    itinerary: [
      { day: "Day 1", detail: "Guwahati to Shillong: settle in, explore Bara Bazar and Police Bazar, try jadoh rice with pork at a local dhaba." },
      { day: "Day 2", detail: "Cherrapunji: Nohkalikai Falls, Mawsmai Cave, and the viewpoints above the Bangladesh plains." },
      { day: "Day 3", detail: "Tyrna village and the full root bridge trek — down 3,500 steps to the double-decker bridge and back up." },
    ],
  },
  {
    slug: "nepal",
    title: "Nepal",
    eyebrow: "Himalayan temples and trekking for Indian travellers",
    description:
      "No passport required for Indian citizens — just Aadhaar or voter ID. Nepal combines Himalayan trekking, UNESCO-listed temple squares, and lakeside towns at budgets that work well for Indian travellers.",
    image: "/images/nepal-himalayan-temple-view.jpg",
    imageAlt: "Nepal temple rooftops and prayer flags overlooking a Himalayan valley",
    highlights: ["No passport needed", "Pokhara lakeside", "Poon Hill trek"],
    bestTime:
      "October and November for the clearest skies and the best mountain views. March to May is also reliable. Monsoon (June to September) is green but clouds hide the Himalayas.",
    howToReach:
      "Direct flights to Kathmandu (KTM) from Delhi, Mumbai, Kolkata, and Bengaluru. Indian citizens need only a valid Aadhaar card or voter ID — no passport, no visa fee.",
    gettingAround:
      "Kathmandu taxis and ride-hailing apps cover the valley. Tourist buses run Kathmandu–Pokhara (around 7 hours). Domestic flights to Pokhara or Lukla are available for time-pressed travellers.",
    budget:
      "A 7-day trip runs roughly ₹35,000–60,000 per person including flights, mid-range stays, food, and local transport. Indian rupees up to ₹100 denominations are accepted in Nepal.",
    itinerary: [
      { day: "Days 1–2", detail: "Kathmandu: Pashupatinath at dawn, Boudhanath stupa, and Bhaktapur Durbar Square." },
      { day: "Days 3–4", detail: "Bus or fly to Pokhara: Phewa Lake, the World Peace Pagoda, and the Annapurna skyline at dawn." },
      { day: "Days 5–7", detail: "Poon Hill trek from Nayapul — 3 to 4 days of moderate walking through Ghorepani for a sunrise view of Dhaulagiri and the Annapurnas." },
    ],
  },
  {
    slug: "kashmir",
    title: "Kashmir",
    eyebrow: "Dal Lake, mountain meadows and valley roads",
    description:
      "Dal Lake houseboats at dawn, the wide meadows of Gulmarg, the Lidder valley road to Pahalgam — Kashmir is a place of real scale and beauty, best experienced slowly and with local guidance.",
    image: "/images/kashmir-dal-lake-summer.jpg",
    imageAlt: "Dal Lake shikaras and houseboats below snow-capped Kashmir mountains",
    highlights: ["Dal Lake houseboats", "Gulmarg meadows", "Pahalgam valley"],
    bestTime:
      "April to June for blooming meadows, mild temperatures, and clear mountain views. December to February for snow in Gulmarg and Pahalgam, but cold in Srinagar.",
    howToReach:
      "Fly into Srinagar (SXR) — direct flights from Delhi take around 1.5 hours. The road from Jammu via the NH44 tunnel is also an option if you prefer not to fly.",
    gettingAround:
      "Hired cars with local drivers are the practical choice for Gulmarg and Pahalgam. Shikaras on Dal Lake are slow and cheap. The gondola at Gulmarg is the main attraction for the upper meadows.",
    budget:
      "A week in Kashmir runs roughly ₹25,000–55,000 per person including flights, a houseboat or guesthouse, food, and travel within the valley. Houseboat prices vary widely — negotiate directly.",
    itinerary: [
      { day: "Days 1–2", detail: "Srinagar: morning shikara on Dal Lake, old city Jama Masjid, Nishat and Shalimar Bagh Mughal gardens." },
      { day: "Day 3", detail: "Gulmarg: the two-stage gondola to 3,980 m, flower meadows in June and July, ski season in winter." },
      { day: "Days 4–5", detail: "Drive to Pahalgam via the Pampore saffron fields and Awantipora temple ruins, then Betaab Valley and the Lidder river walk." },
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
    updatedAt: "2026-07-08",
    readingTime: "11 min read",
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
          "Between June and September the plateau gets some of the heaviest rainfall in Maharashtra, and the town changes character completely. The summer crowds thin out, hotel prices soften, and the famous viewpoints spend long stretches inside cloud. What you get in exchange is a working hill station at its greenest: waterfalls that only exist in these months, moss on every wall, and the smell of wet forest that no October visit can reproduce.",
          "This is why the monsoon trip needs a different mindset. In peak season you can run a checklist — six viewpoints, boating, market, home. In the rain, the fog decides your itinerary, not you. Travellers who accept that come back describing the best trip of their year; travellers who fight it come back with photographs of grey walls of mist and a sense of having been cheated.",
          "Plan the trip around slower movement: one major viewpoint window, one market walk, one warm meal, and one short detour toward Panchgani or Tapola rather than a packed route map.",
        ],
      },
      {
        heading: "How to reach, and when the drive is the point",
        body: [
          "Mahabaleshwar sits about 120 km from Pune — roughly three hours through Wai or Panchgani — and about 250 km from Mumbai, which takes five to six hours in monsoon traffic. The nearest railhead is Wathar and the nearest airport is Pune, but this is overwhelmingly a road trip destination, and in the rains the drive itself is half the reason to go.",
          "From Pune, the climb after Wai is the highlight: the ghat switches back through farmland that turns emerald in July, with waterfalls appearing at the roadside as you gain height. From Mumbai, leave early — before seven — so the expressway and the Poladpur–Ambenali ghat sections happen in daylight and before weekend traffic stacks up.",
          "Whichever side you come from, fuel up before the final ghat, keep the washer fluid topped, and treat the last hour as slow scenic driving rather than a stretch to push through. Fog on these roads can drop visibility to a car length within minutes, and the correct response is always speed reduction, not fog lamps and hope.",
        ],
      },
      {
        heading: "A simple two-day route",
        body: [
          "Day one works best as an arrival day: Lingmala waterfall if visibility is kind, Venna Lake for an easy walk, then the old market for corn, chikki, strawberries, and rain gear you forgot to pack.",
          "Venna Lake in the rain is a different experience from the pedal-boat postcard of summer — quieter, wrapped in mist at the edges, with roasted corn sellers doing their best business of the year. Give the old market more time than feels necessary. The lanes behind the main strip hold the older shops: strawberry and mulberry products from the surrounding farms, chikki made in the same families for generations, and leather chappals that outlast anything from a mall.",
          "On day two, begin early for Arthur Seat or Kate's Point, keep Panchgani as a flexible detour, and leave enough buffer for fog, traffic, and wet ghat driving.",
          "The early start matters more in monsoon than any other season: the clearest windows tend to come between dawn and mid-morning, before the day's cloud builds. If Arthur Seat is open, you get the Sahyadris' most dramatic drop with the valley smoking below you. If it is shut inside fog, Kate's Point and the Needle Hole rock sit lower and clear more often. Panchgani's Table Land works as the fallback — a flat laterite plateau that is atmospheric even in light rain.",
        ],
      },
      {
        heading: "When the fog closes in",
        body: [
          "Every monsoon trip here includes at least one stretch where visibility simply ends. This is not the failure case; it is part of the format. The town has a wet-weather repertoire if you stop treating viewpoints as the only currency.",
          "The Tapola road south of town is the best fog drive in the region — a narrow forest road toward the Shivsagar backwaters where the mist between the trees is the attraction rather than the obstruction. Old Mahabaleshwar's Panchganga temple, where five rivers are said to rise, is centuries older than the British hill station and sits quietly in the rain with none of the viewpoint crowds.",
          "And there is the simplest option: a long lunch. Strawberry-and-cream at a farm stall, vada pav from a market cart, or a full Maharashtrian thali while the rain works on the roof. Shopkeepers here have watched fifty monsoons and will tell you which viewpoint might open by afternoon more accurately than any app.",
        ],
      },
      {
        heading: "What a monsoon weekend costs",
        body: [
          "A relaxed weekend for two runs roughly ₹8,000–15,000 including a mid-range stay, fuel, and food — and monsoon is the cheap end of that range. Hotels that hold firm in May negotiate in July, and walk-in rates midweek can drop well below the booking sites.",
          "Budget the fuel honestly: the Pune round trip is about 250 km and the Mumbai round trip about 500 km, plus ghat driving's heavier consumption. Food is where the trip earns its money — market snacks and farm stalls cost little, and even the better hotel dining rooms are modest by city standards.",
          "The one thing not to economise on is the vehicle. If your tyres are near the end of their life or your wipers streak, fix that before the trip, not after the first emergency stop in fog.",
        ],
      },
      {
        heading: "Is Mahabaleshwar safe in monsoon?",
        body: [
          "Use tyres and brakes you trust, avoid late-night ghat driving, carry a dry bag for electronics, and do not chase waterfall edges for photographs.",
          "The specific risks are worth naming. Fog is the big one — it closes viewpoints fast and turns familiar ghat corners blind, which is why the driving day should end before dark. Wet laterite and moss make viewpoint railings and waterfall approaches genuinely slippery, and most monsoon accidents here are falls at the edges, not crashes on the road. Landslide-related delays happen on the approach ghats in heavy spells; check road status before leaving and keep a half-day of slack in the plan.",
          "None of this argues against the trip. It argues for the monsoon shape of it: early starts, daylight driving, flexible bookings, and a willingness to swap the itinerary for the weather in front of you.",
          "The best monsoon travel in the Sahyadris rewards patience. If visibility closes, switch from viewpoint hunting to food, forests, and stories from local shopkeepers.",
        ],
      },
    ],
    faqs: [
      {
        question: "How many days are enough for Mahabaleshwar in monsoon?",
        answer:
          "Two days work well: an easy arrival day around Venna Lake and the old market, then an early start for Arthur Seat or Kate's Point with Panchgani as a flexible detour. Build in buffer time — fog and wet ghat traffic slow everything down.",
      },
      {
        question: "Is Mahabaleshwar worth visiting during the rains?",
        answer:
          "Yes, if you go for atmosphere rather than a viewpoint checklist. Viewpoints disappear and return with the fog, waterfalls run full, and the market and forest roads are at their most alive. Go in October to June instead if you want guaranteed clear views.",
      },
      {
        question: "What should I pack for a monsoon trip to Mahabaleshwar?",
        answer:
          "A proper rain shell, footwear with grip, a dry bag for electronics, and a vehicle with tyres and brakes you trust. Skip umbrellas at the windy viewpoints — they are useless in ghat weather.",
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
    faqs: [
      {
        question: "Which Maharashtra road trip is best for a first long weekend?",
        answer:
          "Mumbai to Mahabaleshwar is the gentlest start: good roads, plenty of food stops, and an easy two-day rhythm. Pune to Bhandardara suits drivers who want lakes, forts, and quieter night skies with less tourist traffic.",
      },
      {
        question: "Are the Western Ghats safe to drive during monsoon?",
        answer:
          "Yes, with conservative planning: check ghat and landslide advisories before leaving, drive only in daylight, use tyres and brakes you trust, and keep the itinerary loose enough to wait out heavy bursts of rain or fog.",
      },
      {
        question: "Do I need to book stays in advance for these routes?",
        answer:
          "For long weekends, yes — hill stations and Konkan beach towns fill up fast on Friday nights. Book the first night at minimum, and keep the second flexible if you want room to follow the weather.",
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
    faqs: [
      {
        question: "What should you look at in an Indian fort besides the view?",
        answer:
          "Read the fort as a system: where water was stored, how the gates turn to slow attackers, what the bastions could see, and how temples, granaries, and settlements relate to defence. Those details explain why the fort exists at all.",
      },
      {
        question: "What is good etiquette when visiting Indian forts?",
        answer:
          "No littering, no loud music, no carving names, no climbing over risky edges, and no treating living shrines inside fort walls as photo props. Many forts are still active places of worship and local memory.",
      },
      {
        question: "Do I need a guide to appreciate a fort visit?",
        answer:
          "Not always, but a good local guide adds the stories that plaques leave out — who controlled the route, where the water came from, and what local memory preserves that official histories skip. Budget an hour for one at any major fort.",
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
    faqs: [
      {
        question: "What does tokenism look like in travel writing?",
        answer:
          "Treating rituals, dress, and people as exotic backdrops instead of living systems — a photo of a performer with no name, a festival reduced to colours, a cuisine reduced to a thali shot. The test is whether the piece helps a reader understand and behave better.",
      },
      {
        question: "How can travellers photograph culture respectfully?",
        answer:
          "Ask before photographing people, put the camera down during moments of worship unless invited, and learn what the ritual means before publishing it. If a place asks for no photography, that is the answer.",
      },
      {
        question: "How do I support local economies while travelling?",
        answer:
          "Spend where the money stays: local guides, family-run food, artisan purchases at fair prices, and homestays over chains where possible. Context helps here too — knowing what a craft takes to make changes what you are willing to pay for it.",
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
    updatedAt: "2026-07-08",
    readingTime: "12 min read",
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
          "This sounds obvious until you watch people plan the opposite trip. The first time abroad carries a long list of small unknowns — immigration counters, currency, SIM cards, unfamiliar transport apps, food you cannot read the name of — and every one of them costs a little confidence. A destination that removes half of those unknowns leaves you with attention to spare for the reason you travelled: the place itself.",
          "Thailand, Vietnam, Singapore, Dubai, Sri Lanka, Bali, and parts of Europe can all work, but the right choice depends on budget, travel style, documents, and appetite for uncertainty.",
          "There is no prize for difficulty on trip one. The traveller who starts with Bangkok and comes home confident books the harder trip next year. The traveller who starts with a four-country Europe sprint often comes home exhausted and waits three years to try again.",
        ],
      },
      {
        heading: "The shortlist, compared honestly",
        body: [
          "Nepal is the softest possible start: Indian citizens need only an Aadhaar card or voter ID — no passport, no visa fee — and a week of Kathmandu and Pokhara runs roughly ₹35,000–60,000 per person. It is a real international trip with a fraction of the paperwork, and Himalayan views no city break can match.",
          "Thailand and Sri Lanka are the classic first flights. Thailand offers visa-on-arrival or e-visa options for Indians, four-to-five-hour direct flights from most metros, and a week at roughly ₹50,000–90,000 per person. Sri Lanka is closer still — under two hours from southern India — with an online ETA and a week at ₹40,000–70,000, plus food that feels half-familiar from the first meal.",
          "Vietnam is the value pick: an e-visa, one-stop or direct flights to Hanoi and Ho Chi Minh City, and a rich week at ₹45,000–80,000. Bali runs ₹55,000–95,000 with visa-on-arrival and suits travellers who want the long-haul feeling without long-haul logistics.",
          "Dubai and Singapore trade spontaneity for polish. Both are short direct flights with immaculate transport and easy Indian food; Dubai's 4–5 day trips run ₹50,000–1,00,000 and Singapore's week runs ₹70,000–1,20,000. Singapore needs a visa arranged in advance, so it rewards planners over improvisers. Always confirm the current visa rule for any of these before booking — processes change without much notice.",
        ],
      },
      {
        heading: "What Indian travellers should compare",
        body: [
          "Compare visa process, flight cost, local transport, vegetarian food access, weather, currency volatility, travel insurance, and how much local planning can be done from India.",
          "Two of these matter more than people expect. Local transport determines how the whole trip feels: Bangkok's BTS, Singapore's MRT, and Grab across Southeast Asia mean you are never stranded, while destinations that depend on negotiated taxis add a small tax of stress to every movement. And vegetarian food access is worth researching specifically, not assuming — Thailand and Vietnam are manageable with a few learned phrases, while Dubai and Singapore are effortless.",
          "Weather is the quiet trip-killer. A November week in Thailand and a June week in Thailand are different products at the same price. Check the season honestly against your dates before falling for a flight deal.",
        ],
      },
      {
        heading: "Documents and money, in order",
        body: [
          "Start with the passport: it needs at least six months of validity beyond your travel dates, and if you do not have one yet, apply before booking anything — normal processing takes weeks, not days. Then the visa or e-visa for your destination, printed and saved offline, along with return tickets and hotel confirmations, which most immigration counters ask first-time travellers to show.",
          "Travel insurance is not optional padding. A basic policy costs a few hundred rupees a day and turns a hospital visit abroad from a financial emergency into an inconvenience. Buy it when you buy the flights.",
          "For money, carry a spread: a forex card or international-enabled debit card as the main source, a modest amount of destination currency exchanged in India for the first day, and one backup card kept separately from the wallet. Tell your bank you are travelling so the first foreign transaction does not trigger a freeze.",
        ],
      },
      {
        heading: "A first-day plan beats a perfect itinerary",
        body: [
          "Arrival anxiety is the sharpest part of a first trip, and it dissolves if the first six hours are decided in advance. Before you fly, know exactly three things: how you will get a SIM or eSIM working at the airport, how you will reach the hotel (airport rail, a prepaid counter, or a ride-hailing pickup point — named, not 'we'll figure it out'), and where your first meal is coming from.",
          "Keep day one deliberately light: check in, eat, walk one neighbourhood, sleep early. The itinerary proper starts on day two, when the country has stopped feeling like an exam.",
          "Plan the first day tightly and the rest loosely. That single asymmetry — certainty at the start, flexibility after — is the difference between a first trip that builds a traveller and one that merely gets survived.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which country is easiest for a first international trip from India?",
        answer:
          "Thailand and Sri Lanka are the classic starters: short direct flights, simple visa processes for Indians, familiar food options, and forgiving logistics. Nepal is even simpler — Indian citizens need only Aadhaar or voter ID, no passport.",
      },
      {
        question: "What documents do Indians need for a first international trip?",
        answer:
          "A passport with at least six months validity, the destination's visa or e-visa approval, return tickets, hotel confirmations, travel insurance, and proof of funds. Keep printed and digital copies of everything — immigration counters ask.",
      },
      {
        question: "How much should I budget for a first trip abroad?",
        answer:
          "Roughly ₹40,000–90,000 per person for a week in Southeast Asia or Sri Lanka including flights, mid-range stays, food, and local transport. Singapore and Dubai run higher; Nepal runs lower. Add a 10–15% buffer for currency swings and surprises.",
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
    faqs: [
      {
        question: "What monsoon riding gear matters most?",
        answer:
          "Waterproof gloves, a pinlock or anti-fog visor plan, dry base layers, reflective details, and a dry bag for electronics. Grip and visibility beat outright waterproofing — being dry but unable to see or brake is not a win.",
      },
      {
        question: "When should you cancel or turn back on a monsoon ride?",
        answer:
          "When fog removes lane visibility, when water crosses the road fast, or when the group goes cold and silent. Decide your turn-back points before the ride starts — the itinerary is never more important than the ride home.",
      },
      {
        question: "Are new riders okay in the Western Ghats during monsoon?",
        answer:
          "Active rain in the ghats is not the place to learn. New riders should build wet-weather experience on short, familiar roads first, or join an experienced group that plans conservative distances with safe exit points.",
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
    faqs: [
      {
        question: "How do I start researching a destination I know nothing about?",
        answer:
          "Answer the same ten questions every time: why go, when to go, how to reach, what to do, where to stay, what to eat, what it costs, the local context, the safety notes, and a rough day-by-day plan. The checklist stays constant; only the answers change.",
      },
      {
        question: "What derails Indian trips most often?",
        answer:
          "Unrealistic budgets, misjudged seasons, and assumptions about local transport. Pin down costs in rupees, check whether your chosen month helps or hurts the destination, and confirm how you will actually move around before booking anything.",
      },
      {
        question: "How far ahead should I plan a trip in India?",
        answer:
          "Trains and popular hill stations need 4–8 weeks of lead time in peak season; flights are best 3–6 weeks out. Permits for places like Northeast India or high-altitude routes need longer. Last-minute works only for road trips with flexible stays.",
      },
    ],
  },
  {
    slug: "video-western-ghats-monsoon-ride",
    title: "Western Ghats Monsoon Ride: What the Video Does Not Show",
    dek: "A companion guide to the rain-soaked ride: fog, wet braking, camera choices, safe turn-back points, and how to plan the same route without copying the risk.",
    category: "videos",
    destination: "maharashtra",
    region: "Western Ghats, Maharashtra",
    publishedAt: "2026-06-12",
    readingTime: "7 min read",
    difficulty: "Moderate",
    terrain: "Wet ghats, fog, waterfalls, village roads and slippery shoulders",
    bestVehicle: "Rain-ready motorcycle or a patient self-drive car",
    bestSeason: "July to September for atmosphere; October for easier roads",
    leadMagnet: "Monsoon Road Trip Packing Checklist",
    route: {
      title: "Western Ghats monsoon ride companion route",
      embedUrl:
        "https://www.google.com/maps?q=Mumbai%20Pune%20Tamhini%20Ghat%20Malshej%20Ghat%20Mahabaleshwar&output=embed",
      stops: ["Mumbai or Pune start", "Tamhini Ghat", "Malshej Ghat", "Mahabaleshwar", "Safe return window"],
      warnings: [
        "Fog can erase lane visibility within minutes",
        "Waterfalls and moss make shoulders unsafe for parking",
        "Plan a turn-back point before the weather changes",
      ],
    },
    image: "/images/videos/western-ghats-monsoon-video.jpg",
    imageAlt: "Travel video camera mounted on a motorcycle beside a misty Western Ghats monsoon road",
    tags: ["Video", "Monsoon", "Western Ghats", "Motorcycle travel", "Road safety"],
    sections: [
      {
        heading: "Who should watch this ride",
        body: [
          "This video is for viewers who love the drama of monsoon roads but want the truth behind the cinematic frame. The mist, waterfalls, wet tarmac, and low clouds look beautiful on camera because the route is constantly changing; the same change is what makes the ride tiring.",
          "Watch it for atmosphere first. Then use this page to decide whether you should ride, drive, postpone, or choose a shorter loop with better exits.",
        ],
      },
      {
        heading: "What the camera hides",
        body: [
          "A camera makes rain look soft. On the road, rain means longer braking distances, cold fingers, fogged visors, waterlogged gloves, and groups that slowly stop talking because everyone is tired. Those small details decide whether the day stays enjoyable.",
          "The ride also has invisible work: wiping lenses, checking battery pouches, finding safe pull-offs, protecting microphones, and deciding not to shoot when the shoulder is too narrow. The best shot is never worth blocking traffic on a blind bend.",
        ],
      },
      {
        heading: "How to plan the same feeling safely",
        body: [
          "Do not copy the full route unless the weather, rider fitness, and vehicle condition support it. Choose one ghat section, leave early, finish before dark, and mark two places where you can turn back without feeling like the day failed.",
          "Pack dry layers, waterproof phone storage, a clean visor plan, and warm food stops. If the video makes you want the ride, let this guide make you honest about the margins.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is this Western Ghats monsoon route beginner friendly?",
        answer:
          "Not on a motorcycle in active rain. Beginners should drive with an experienced driver or choose a short, familiar ghat section in lighter weather. The risk is not speed; it is fog, braking distance, fatigue, and slippery edges.",
      },
      {
        question: "What should I notice while watching the video?",
        answer:
          "Look for visibility, road shoulders, water flow across the road, rider spacing, and where the group stops. Those details are more useful for planning than the most dramatic waterfall shots.",
      },
      {
        question: "Can families use this video to plan a car trip?",
        answer:
          "Yes, but keep the route shorter, avoid night ghats, and build in food and restroom stops. A car makes the weather more comfortable, but fog and landslide delays still need conservative timing.",
      },
    ],
  },
  {
    slug: "video-kannur-theyyam-night",
    title: "A Night at Theyyam in Kannur: How to Watch Without Intruding",
    dek: "A video companion for cultural travellers: what happens through the night, when to put the camera down, and how to attend Theyyam with respect.",
    category: "videos",
    destination: "kerala",
    region: "Kannur and Kasaragod, Kerala",
    publishedAt: "2026-06-12",
    readingTime: "8 min read",
    difficulty: "Easy",
    terrain: "Shrine courtyards, village roads, late-night waiting and dawn rituals",
    bestVehicle: "Car or two-wheeler with a local host",
    bestSeason: "October to April, depending on shrine calendars",
    leadMagnet: "Kerala temple etiquette guide",
    image: "/images/videos/kannur-theyyam-video-night.jpg",
    imageAlt: "Camera filming a Theyyam ritual from a respectful distance in a North Kerala shrine courtyard",
    tags: ["Video", "Theyyam", "Kerala", "Cultural travel", "Responsible filming"],
    sections: [
      {
        heading: "Why this video needs context",
        body: [
          "Theyyam is visually overwhelming: fire, drums, face paint, towering headgear, and a performer moving through the courtyard with an intensity that pulls every camera upward. But the point of the night is not performance for visitors. It is a ritual in which local families, devotees, and shrine communities meet a deity or ancestral presence.",
          "That is why this companion article matters. It helps a viewer understand where to stand, when to film, when to lower the phone, and how to let the ritual remain larger than the video.",
        ],
      },
      {
        heading: "The rhythm of the night",
        body: [
          "A Theyyam night is mostly waiting until suddenly it is not. Drummers gather, lamps are lit, relatives move through the courtyard, children fall asleep, and then the performer appears transformed. The most powerful moments may happen before dawn, long after casual visitors have left.",
          "The video compresses that rhythm into minutes. If you attend in person, bring patience, modest clothing, water, and a willingness to leave your schedule open the next morning.",
        ],
      },
      {
        heading: "Filming etiquette for creators and travellers",
        body: [
          "Ask before filming close, avoid flash, never step in front of devotees, and do not chase the performer for a dramatic angle. If a local host indicates a moment is private, stop recording without debate.",
          "The stronger video is not always the closest video. Wide frames that show space, sound, waiting, and community often tell the truth better than a tight portrait taken at the wrong time.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can visitors attend Theyyam in Kannur?",
        answer:
          "Often yes, but it depends on the shrine, date, and local context. Go through a local host or homestay that knows which Theyyam events welcome visitors and what behaviour is expected.",
      },
      {
        question: "Is it okay to photograph or film Theyyam?",
        answer:
          "Sometimes, but always ask and follow local cues. Avoid flash, keep distance, and stop filming during private or sensitive ritual moments. The priority is respect, not content capture.",
      },
      {
        question: "What should I wear to a Theyyam event?",
        answer:
          "Dress modestly and comfortably for a long night in a shrine courtyard. Avoid loud behaviour, intrusive posing, and clothing that treats the ritual as a costume backdrop.",
      },
    ],
  },
  {
    slug: "video-ladakh-first-days-acclimatisation",
    title: "Ladakh Day One: The Most Important Part of the Video Is Rest",
    dek: "A companion article for the first Ladakh episode: why the quiet acclimatisation day matters more than Khardung La, Pangong, or any drone shot.",
    category: "videos",
    destination: "ladakh",
    region: "Leh, Ladakh",
    publishedAt: "2026-06-12",
    readingTime: "7 min read",
    difficulty: "Moderate",
    terrain: "High-altitude town, short walks, cold desert light and thin air",
    bestVehicle: "Walk locally on day one; use a taxi only for short Leh visits",
    bestSeason: "June to September for the classic road season",
    leadMagnet: "Ladakh permits and acclimatisation checklist",
    route: {
      title: "Leh first-day acclimatisation map",
      embedUrl:
        "https://www.google.com/maps?q=Leh%20Market%20Shanti%20Stupa%20Leh%20Palace%20Ladakh&output=embed",
      stops: ["Leh airport", "Stay and rest", "Leh Market", "Shanti Stupa", "Leh Palace"],
      warnings: [
        "Do not drive to high passes on arrival day",
        "Headache that worsens at rest is a warning sign",
        "Hydration, sleep, and slow walking matter more than sightseeing",
      ],
    },
    image: "/images/videos/ladakh-acclimatisation-video.jpg",
    imageAlt: "Camera, notebook and water bottle on a Leh terrace for a Ladakh acclimatisation filming day",
    tags: ["Video", "Ladakh", "Acclimatisation", "High altitude", "Road trips"],
    sections: [
      {
        heading: "Why day one looks quiet",
        body: [
          "The first Ladakh video may not be the loudest episode, and that is exactly the point. The most important travel decision in Leh is what you do not do on arrival day: no Khardung La, no rushed Pangong departure, no proving fitness at altitude.",
          "A good first day is boring in the best way. Check in, drink water, eat lightly, walk slowly if you feel fine, and let the body understand where it has landed.",
        ],
      },
      {
        heading: "What to watch for in the episode",
        body: [
          "Notice the pace: short walks, long pauses, simple food, and landmarks that are close to town. Shanti Stupa and Leh Palace are not just sightseeing options; they are gentle tests of how your body responds to stairs and thin air.",
          "Also notice the light. Ladakh makes even a rest day visually rich: prayer flags, mud-brick lanes, dry mountains behind market streets, and a sky that changes fast. You do not need to chase distance to make the day memorable.",
        ],
      },
      {
        heading: "How to use this before your own trip",
        body: [
          "Build two nights in Leh before Nubra or Pangong. Keep the first day free, keep the second day local, and move higher only if sleep, appetite, and energy feel normal. Consult a doctor before using altitude medication.",
          "The video should make rest feel like part of the journey, not a delay. In Ladakh, patience is not a soft travel style; it is the safety plan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I visit Khardung La on the day I land in Leh?",
        answer:
          "You should not. Landing in Leh already places you at high altitude. Spend the first day resting and keep the second day light before crossing higher passes.",
      },
      {
        question: "What is a good first-day plan in Leh?",
        answer:
          "Rest at your stay, drink water, eat lightly, and take only a short local walk if you feel well. Leh Market, Shanti Stupa, and Leh Palace can wait until your body feels settled.",
      },
      {
        question: "What altitude symptoms should I take seriously?",
        answer:
          "A worsening headache, nausea, dizziness, breathlessness at rest, confusion, or loss of coordination should be treated seriously. Stop ascending and seek medical help; descent is the real fix when symptoms worsen.",
      },
    ],
  },
  {
    slug: "video-first-international-thailand-confidence",
    title: "First International Trip Video: Thailand Without the Airport Panic",
    dek: "A companion guide for Indian first-timers: how to read the Thailand episode for airport steps, money choices, food comfort, transport, and day-one confidence.",
    category: "videos",
    destination: "thailand",
    region: "Bangkok and Southern Thailand",
    publishedAt: "2026-06-12",
    readingTime: "7 min read",
    difficulty: "Easy",
    terrain: "Airports, city streets, temples, markets, ferries and beach transfers",
    bestVehicle: "Flights, airport rail, ferries, ride-hailing and walking",
    bestSeason: "November to February for cooler, drier weather",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/videos/thailand-first-trip-video.jpg",
    imageAlt: "First international trip filming kit with passport, camera, cash and Bangkok temple lights",
    tags: ["Video", "Thailand", "First international trip", "Indian travellers", "Travel confidence"],
    sections: [
      {
        heading: "Who this video is really for",
        body: [
          "This episode is for the person who wants to travel abroad but feels the pressure of the first airport, first immigration counter, first foreign currency payment, and first meal in a country where the signs look different. Thailand works because it makes those firsts manageable.",
          "The article turns the video into a calm sequence: documents, arrival, money, transport, food, and the first evening. That is the part most first-timers need before the beaches and temples feel exciting.",
        ],
      },
      {
        heading: "What to notice while watching",
        body: [
          "Watch the airport moments carefully: where documents are kept, how bags are handled, when local cash appears, and how the first ride from the airport is chosen. Those are not boring logistics; they are what make the first day feel controlled.",
          "Then notice food and comfort. Indian restaurants, vegetarian options, convenience stores, familiar rice dishes, and easy transport are the reasons Thailand works so well as a first international trip.",
        ],
      },
      {
        heading: "The day-one confidence plan",
        body: [
          "Before you fly, confirm the current visa or entry rule from official sources, keep passport and approval documents offline, arrange a clear airport-to-stay route, and carry enough local currency for the first few hours.",
          "Do not schedule an ambitious first day. Check in, eat, walk a small area, learn one transport route, and sleep. The trip opens up once the first evening goes smoothly.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Thailand good for a first international trip from India?",
        answer:
          "Yes. It has short flights from India, strong tourist infrastructure, familiar food options, easy local transport, and enough variety for a short trip without overwhelming a first-timer.",
      },
      {
        question: "What should first-time travellers watch for in the video?",
        answer:
          "Focus on the arrival sequence: documents, money, transport, SIM or internet access, and first meal. These steps decide how calm your first foreign day feels.",
      },
      {
        question: "Should I plan beaches on the first day?",
        answer:
          "Not unless your flight lands directly near the beach and timing is easy. For most first-timers, a gentle arrival day in Bangkok or near the airport is better than rushing into a transfer while tired.",
      },
    ],
  },
  {
    slug: "video-goa-beyond-beaches-heritage-day",
    title: "Goa Beyond Beaches: The Heritage Day Behind the Video",
    dek: "A companion article for the quieter Goa episode: Fontainhas lanes, Old Goa churches, spice farms, river roads, and why the best scenes happen away from the beach strip.",
    category: "videos",
    destination: "goa",
    region: "Goa, India",
    publishedAt: "2026-06-12",
    readingTime: "6 min read",
    difficulty: "Easy",
    terrain: "Old city lanes, church complexes, river roads, markets and spice-farm interiors",
    bestVehicle: "Two-wheeler for confident riders; taxi or car for families",
    bestSeason: "November to February for clear days; monsoon for quieter green interiors",
    leadMagnet: "Weekend Road-Trip Budget Sheet",
    route: {
      title: "Goa heritage video day route",
      embedUrl:
        "https://www.google.com/maps?q=Fontainhas%20Panaji%20Old%20Goa%20Ponda%20Spice%20Plantation%20Goa&output=embed",
      stops: ["Fontainhas", "Panaji market", "Old Goa churches", "Ponda spice farms", "Mandovi riverside"],
      warnings: [
        "Old Goa is best before tour buses arrive",
        "Some spice-farm experiences are staged; choose carefully",
        "Village roads are narrow and need slow riding",
      ],
    },
    image: "/images/videos/goa-heritage-video-day.jpg",
    imageAlt: "Video camera and notebook on a scooter in a quiet Goan heritage lane",
    tags: ["Video", "Goa", "Heritage travel", "Old Goa", "Cultural travel"],
    sections: [
      {
        heading: "Why this Goa video is quieter",
        body: [
          "The beach version of Goa is easy to film: waves, shacks, sunsets, scooters. This episode looks for the slower Goa behind that image: tiled houses in Fontainhas, church bells in Old Goa, spice farms near Ponda, and river roads where the state feels lived in rather than performed.",
          "It is made for travellers who have already seen the beach strip or who want their first Goa trip to include more than nightlife and sand.",
        ],
      },
      {
        heading: "The best sequence to follow",
        body: [
          "Start before 8 a.m. in Fontainhas, when the lanes are quiet and residents are beginning the day. Move to Old Goa before the tour buses arrive, then continue inland toward Ponda if you want a spice-farm lunch or a slower village-road ride.",
          "The video works because the day has contrast: painted houses, massive churches, working markets, green interiors, and the Mandovi river as a thread between them.",
        ],
      },
      {
        heading: "How to travel it respectfully",
        body: [
          "Fontainhas is not a set. People live in those houses, so keep voices low, do not block doors, and avoid posing on private steps. Churches are active religious spaces, not just architecture; dress and behave accordingly.",
          "If you visit a spice farm, choose one that explains cultivation and local food rather than only staging a performance. The best Goa content leaves money and attention with people who keep the place alive.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I do this Goa heritage route in one day?",
        answer:
          "Yes. Fontainhas, Old Goa, and a Ponda-side spice farm can fit into one full day if you start early. Families may prefer a taxi or car; confident riders can use a scooter or motorcycle.",
      },
      {
        question: "Is Fontainhas only for photography?",
        answer:
          "No. It is a living neighbourhood with Portuguese-era houses, small chapels, galleries, bakeries, and residents. Photograph respectfully and spend time walking rather than treating it as a backdrop.",
      },
      {
        question: "When should I visit Old Goa churches?",
        answer:
          "Early morning, ideally before 9 a.m., when the light is softer and tour buses have not filled the complex. Dress modestly and keep phones away during prayer.",
      },
    ],
  },
  {
    slug: "video-story-template-road-trip",
    title: "From Travel Video to Route Plan: How to Use a Soul Sanchari Episode",
    dek: "How a cinematic episode becomes a practical guide with maps, stops, gear notes, timestamps, and the honest lessons that do not fit inside the edit.",
    category: "videos",
    destination: "maharashtra",
    region: "India",
    publishedAt: "2026-06-03",
    readingTime: "4 min read",
    difficulty: "Easy",
    terrain: "Creator workflow",
    bestVehicle: "Camera, notes app and route archive",
    leadMagnet: "Travel Creator Field Notes Template",
    image: "/images/videos/video-route-plan-workflow.jpg",
    imageAlt: "Travel video editing desk with route notes, maps, camera batteries and a blurred video timeline",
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
    image: "/images/spiti-valley-road.jpg",
    imageAlt: "High mountain road cutting through Spiti Valley's cold desert landscape",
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
    image: "/images/ladakh-high-pass-road.jpg",
    imageAlt: "Ladakh high-pass road with prayer flags and cold desert mountains",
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
    image: "/images/thailand-temple-market.jpg",
    imageAlt: "Thai temple market scene with street food and warm evening light",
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
    image: "/images/vietnam-lantern-riverside.jpg",
    imageAlt: "Lantern-lit riverside street in Vietnam at dusk",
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
    image: "/images/rajasthan-stepwell.jpg",
    imageAlt: "Rajasthan stepwell with sandstone stairs descending toward a shaded water level",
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
    image: "/images/first-international-documents.jpg",
    imageAlt: "Passport, boarding pass, currency, travel adapter and packing items for a first trip abroad",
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
  {
    slug: "sri-lanka-guide-indian-travellers",
    title: "Sri Lanka for Indian Travellers: Close, Green and Easy",
    dek: "A short hop with familiar food and an easy pace — how to plan Sri Lanka's hills, ruins, and southern beaches in one relaxed week.",
    category: "international-travel",
    destination: "sri-lanka",
    region: "Sri Lanka",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    difficulty: "Easy",
    terrain: "Cities, hill-country rail, ancient sites and beaches",
    bestVehicle: "Trains, hired cars with drivers, and tuk-tuks",
    bestSeason: "December to March",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/sri-lanka-hill-train.jpg",
    imageAlt: "Blue train crossing Sri Lanka's misty tea country hills",
    tags: ["Sri Lanka", "International travel", "Indian travellers", "First trip", "Beaches"],
    sections: [
      {
        heading: "Why it feels familiar",
        body: [
          "Sri Lanka is one of the gentlest first trips abroad for Indians. It is a short flight, the food is recognisable, rice and curry is everywhere, and the rhythm of daily life feels close to home while still offering plenty that is new. An online ETA is required before you travel, so apply in advance and confirm the current process.",
          "What you get in return is an unusual amount of variety in a small country: ancient cities, misty tea hills, a famously scenic train, and a warm southern coastline — all reachable within a week without long travel days.",
        ],
      },
      {
        heading: "The route most people love",
        body: [
          "A satisfying loop runs from Colombo up to the cultural triangle — Sigiriya's rock fortress and the Dambulla cave temples — then to Kandy and onward on the hill train to Ella, one of the most beautiful rail journeys in Asia. Finish on the south coast around Galle and Mirissa for beaches, the old Dutch fort, and seasonal whale watching.",
          "Book the Kandy–Ella train seats ahead in peak season, and do not over-schedule: Sri Lanka rewards a slower pace and a little time spent doing nothing on a verandah in the tea country.",
        ],
      },
      {
        heading: "Practical notes",
        body: [
          "Hire a car with a driver for the longer transfers — it is affordable and saves you navigating unfamiliar roads — and use tuk-tuks for short hops. Carry some cash for smaller towns, and agree tuk-tuk fares or use a metered app before you set off.",
          "Seasons flip across the island: the west and south coasts and hill country are best from December to March, while the east coast shines from April to September. Plan your beach time around the right coast for your dates.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Indian travellers need a visa for Sri Lanka?",
        answer:
          "Indian travellers need an online ETA (Electronic Travel Authorization) before arriving. It is quick to apply for online; always confirm the current fee and process on the official portal before booking.",
      },
      {
        question: "How many days do you need for Sri Lanka?",
        answer:
          "A week is ideal for a first trip — enough for the cultural triangle, the hill country and the famous train, and a few days on the south coast. Ten days lets you slow down further.",
      },
      {
        question: "Is Sri Lanka cheap for Indian travellers?",
        answer:
          "It is good value. A week typically costs about ₹40,000–70,000 per person including flights, mid-range stays, food, and transport, with short flight times keeping airfare reasonable.",
      },
      {
        question: "What is the best time to visit Sri Lanka?",
        answer:
          "December to March is best for the west and south coasts and the hill country. The east coast is better from April to September. Pick your dates around the coast you most want to visit.",
      },
    ],
  },
  {
    slug: "singapore-first-trip-indian-travellers",
    title: "Singapore for First-Timers: An Easy, Polished First Trip",
    dek: "Clean, safe, and effortless to navigate — how to plan a smooth first trip to Singapore from India, including budgets and family ideas.",
    category: "international-travel",
    destination: "singapore",
    region: "Singapore",
    publishedAt: "2026-06-04",
    readingTime: "7 min read",
    difficulty: "Easy",
    terrain: "A compact, walkable city with excellent public transport",
    bestVehicle: "The MRT metro, buses and taxis",
    bestSeason: "Year-round",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/singapore-marina-bay.jpg",
    imageAlt: "Singapore Marina Bay waterfront and Gardens by the Bay at blue hour",
    tags: ["Singapore", "International travel", "Indian travellers", "First trip", "Family travel"],
    sections: [
      {
        heading: "The most stress-free first trip",
        body: [
          "If a first trip abroad feels intimidating, Singapore removes almost every worry. It is famously clean and safe, English is an official language, the metro reaches everywhere, and Little India means a familiar meal is never far away. Indian travellers need a visa in advance, so apply early and confirm the current e-visa process.",
          "It is compact enough to see properly in three or four days, which makes it a great standalone trip or an easy add-on to a longer Southeast Asia plan.",
        ],
      },
      {
        heading: "What to do in three days",
        body: [
          "Start with Gardens by the Bay and the Marina Bay waterfront, timed for the evening light show. Spend a day in the old quarters — Little India, Chinatown, and Kampong Glam — for food, temples, and street art. Keep a third day flexible for Sentosa, the excellent zoo and night safari, or a museum if it rains.",
          "Eat at hawker centres rather than restaurants: the food is superb, cheap, and the most enjoyable way to eat your way through the city.",
        ],
      },
      {
        heading: "Budget honestly",
        body: [
          "Singapore is the priciest of the easy first-trip destinations, mostly because of hotels. Budget roughly ₹70,000 to ₹1,20,000 per person for a week, and bring it down by staying in well-located budget hotels and eating at hawker centres.",
          "Buy a tourist transport pass or an EZ-Link card on arrival, carry a light umbrella for the daily tropical showers, and you are set — there is very little that can go wrong here.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Indian travellers need a visa for Singapore?",
        answer:
          "Yes. Indian passport holders need a visa arranged in advance, usually as an e-visa through an authorised agent. Confirm the current process and required documents before you book.",
      },
      {
        question: "How many days are enough for Singapore?",
        answer:
          "Three to four days is enough to see the city properly. It also works well as a short add-on to a longer trip through Malaysia or the rest of Southeast Asia.",
      },
      {
        question: "Is Singapore good for a family trip?",
        answer:
          "Very. It is safe, clean, and easy to get around, with family draws like Sentosa, the zoo and night safari, Gardens by the Bay, and Universal Studios all within easy reach.",
      },
    ],
  },
  {
    slug: "dubai-first-trip-indian-travellers",
    title: "Dubai for First-Timers: A Short Hop with Big Variety",
    dek: "Desert and skyline, souks and malls, and Indian food everywhere — how to plan a quick, easy first trip to Dubai from India.",
    category: "international-travel",
    destination: "dubai",
    region: "United Arab Emirates",
    publishedAt: "2026-06-04",
    readingTime: "7 min read",
    difficulty: "Easy",
    terrain: "Modern city, desert and coast",
    bestVehicle: "The Metro, taxis and ride-hailing",
    bestSeason: "November to March",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/dubai-creek-souks.jpg",
    imageAlt: "Dubai Creek at golden hour with souks, abra boats and skyline",
    tags: ["Dubai", "UAE", "International travel", "Indian travellers", "Family travel"],
    sections: [
      {
        heading: "Why Dubai works as a first trip",
        body: [
          "Dubai is barely three hours from much of India, extremely well connected, and built for visitors. There is a large Indian community, Indian food is everywhere, and the mix of old souks and modern skyline gives a satisfying amount of variety in a short trip. Indian passport holders have straightforward visa options — confirm the current rule before booking.",
          "It suits families and nervous first-timers especially well: everything is organised, safe, and easy to book, from desert safaris to theme parks.",
        ],
      },
      {
        heading: "Old and new in a few days",
        body: [
          "Balance the glossy side with the older city. Spend a morning around Dubai Creek with the gold and spice souks and a short abra boat ride, then a day on the icons — the Burj Khalifa, Dubai Mall, and the fountain show. Add a desert safari for dunes and a sunset, and a beach afternoon at Jumeirah.",
          "If you have an extra day, Abu Dhabi — the Sheikh Zayed Grand Mosque and the Louvre — is an easy add-on by road.",
        ],
      },
      {
        heading: "Timing and budget",
        body: [
          "Go between November and March; the summer months from June to August bring extreme heat that limits what you can do outdoors. A four-to-five-day trip runs roughly ₹50,000 to ₹1,00,000 per person depending on your hotel and how many paid attractions you add.",
          "Use the Metro for the main sights and ride-hailing for the rest, dress modestly at religious sites, and book big-ticket attractions online in advance to skip queues.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Indian travellers need a visa for Dubai?",
        answer:
          "Yes, but the options are straightforward for Indian passport holders, including tourist visas arranged through airlines, hotels, or agents, and visa-on-arrival eligibility for those holding certain US, UK, or Schengen visas. Confirm the current rules before booking.",
      },
      {
        question: "What is the best time to visit Dubai?",
        answer:
          "November to March, when the weather is pleasant for outdoor sightseeing and desert safaris. Avoid June to August, when summer temperatures are extreme.",
      },
      {
        question: "How many days do you need in Dubai?",
        answer:
          "Four to five days is enough for the main city sights, a desert safari, some beach time, and an optional day trip to Abu Dhabi.",
      },
    ],
  },
  {
    slug: "bali-guide-indian-travellers",
    title: "Bali for Indian Travellers: Temples, Rice Fields and Surf",
    dek: "A value-rich introduction to long-haul travel — how to plan Bali's culture, volcanoes, and beaches without trying to do it all.",
    category: "international-travel",
    destination: "bali",
    region: "Bali, Indonesia",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    difficulty: "Easy to moderate",
    terrain: "Rice terraces, temples, volcanoes and beach towns",
    bestVehicle: "Private driver for day trips; scooter for confident riders",
    bestSeason: "April to October",
    leadMagnet: "First International Trip Document Checklist",
    image: "/images/bali-rice-temple.jpg",
    imageAlt: "Balinese temple gate overlooking green rice terraces near Ubud",
    tags: ["Bali", "Indonesia", "International travel", "Indian travellers", "Beaches"],
    sections: [
      {
        heading: "Set up the trip right",
        body: [
          "Bali is a famously easy and good-value introduction to long-haul travel. Indonesia offers visa-on-arrival for Indian travellers, the island is set up for tourism, and your money goes a long way on stays, food, and drivers. Confirm the current visa-on-arrival fee and process before you fly.",
          "The single best planning decision is to split your time between the cultural centre around Ubud and a beach base in the south, rather than trying to see every corner of the island in a week.",
        ],
      },
      {
        heading: "Culture, volcano, beaches",
        body: [
          "Base yourself in Ubud first for rice terraces, temples, art markets, and the surrounding waterfalls, with a pre-dawn Mount Batur hike for a volcano sunrise. Then move south to Seminyak, Uluwatu, or across to the Nusa islands for beaches, surf, and clifftop sunsets.",
          "Hire a private driver for day trips — it is inexpensive and far less stressful than navigating yourself. Scooters are everywhere, but only ride one if you are genuinely confident and have the right licence and insurance, as traffic and crashes are a real risk.",
        ],
      },
      {
        heading: "Season and respect",
        body: [
          "The dry season from April to October is the best time to visit; the wetter months from November to March are greener and quieter but bring more rain. Either way, the island is warm and humid year-round.",
          "Bali's temples are living places of worship: wear a sarong where required, dress modestly, and follow local etiquette at ceremonies. Spend at local warungs and family-run stays to keep your money in the community.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do Indian travellers need a visa for Bali?",
        answer:
          "Indian travellers can get a visa-on-arrival in Bali (Indonesia), payable on landing, or apply for an e-VOA in advance. Always confirm the current fee and conditions on the official portal before travelling.",
      },
      {
        question: "How many days do you need in Bali?",
        answer:
          "A week is a good first trip: three to four days around Ubud for culture and volcanoes, and three to four days at the beaches in the south or on the Nusa islands.",
      },
      {
        question: "Is Bali expensive for Indian travellers?",
        answer:
          "Bali is good value. A week runs roughly ₹55,000–95,000 per person including flights, stays, food, and a driver for sightseeing, with plenty of room to spend less.",
      },
      {
        question: "Is it safe to ride a scooter in Bali?",
        answer:
          "Only if you are an experienced rider with the correct licence and insurance. Traffic is heavy and accidents involving tourists are common. For most visitors, hiring a private driver for day trips is safer and still affordable.",
      },
    ],
  },
  {
    slug: "uttarakhand-valley-of-flowers-road-trip",
    title: "Uttarakhand Road Trip: Valley of Flowers and the Pilgrim Roads",
    dek: "How to plan a Himalayan trip to the Valley of Flowers — when it blooms, how the trek works, and the road route through Garhwal.",
    category: "road-trips",
    destination: "uttarakhand",
    region: "Uttarakhand, India",
    publishedAt: "2026-06-04",
    readingTime: "9 min read",
    difficulty: "Moderate",
    terrain: "Mountain highways, pilgrim towns and a high-altitude trek",
    bestVehicle: "Self-drive or hired car to Govindghat, then on foot",
    bestSeason: "July to early September",
    leadMagnet: "Himalayan trek packing list",
    route: {
      title: "Valley of Flowers route orientation map",
      embedUrl:
        "https://www.google.com/maps?q=Rishikesh%20Devprayag%20Joshimath%20Govindghat%20Ghangaria%20Valley%20of%20Flowers&output=embed",
      stops: ["Rishikesh", "Devprayag", "Joshimath", "Govindghat", "Ghangaria"],
      warnings: [
        "The valley only blooms in the monsoon — landslide risk is real",
        "No stays inside the valley; base at Ghangaria",
        "Acclimatise at Joshimath before the trek",
      ],
    },
    image: "/images/uttarakhand-valley-flowers.jpg",
    imageAlt: "Misty Uttarakhand Himalayan valley trail lined with monsoon wildflowers",
    tags: ["Uttarakhand", "Valley of Flowers", "Road trips", "Trekking", "Himalayas", "Garhwal"],
    sections: [
      {
        heading: "The bloom dictates the timing",
        body: [
          "The Valley of Flowers is unusual because the very thing that makes it special — a high meadow carpeted in wildflowers — only happens during the monsoon, roughly mid-July to early September. That is also landslide season in Garhwal, so the trip is a trade-off you plan around rather than avoid: travel with buffer days, check road conditions, and never push through bad weather.",
          "If you want clear mountain roads instead of flowers, the same region is beautiful in April–June and October, but the valley itself will not be in bloom.",
        ],
      },
      {
        heading: "The road and the trek",
        body: [
          "The drive runs from Rishikesh up through Devprayag and the river confluences to Joshimath, climbing steadily through classic Garhwal pilgrim country. Give yourself a night to acclimatise at Joshimath before driving the short distance to Govindghat, where the road ends and the trek begins.",
          "From Govindghat you walk up to Ghangaria, the base village, and day-trek into the Valley of Flowers from there. There are no stays inside the valley itself, so Ghangaria is where you sleep. The nearby Hemkund Sahib, a high glacial lake and gurudwara, is a steeper add-on for those who are fit and acclimatised.",
        ],
      },
      {
        heading: "Plan it safely",
        body: [
          "This is a permit-controlled national park with fixed entry timings and no overnight stays inside, so plan to enter early and return to Ghangaria the same day. Carry proper rain gear, quick-dry layers, and footwear with grip — the monsoon trail is wet and slippery.",
          "Build in spare days for weather and roadblocks, keep your itinerary flexible, and treat any sign of altitude sickness seriously by descending rather than pushing on. A good Himalayan trip is measured by the margins you leave, not the schedule you keep.",
        ],
      },
    ],
    faqs: [
      {
        question: "When does the Valley of Flowers bloom?",
        answer:
          "The valley is in bloom during the monsoon, roughly mid-July to early September, with peak flowers usually in August. Outside this window the meadow is green but not flowering, and the park is closed in winter.",
      },
      {
        question: "How hard is the Valley of Flowers trek?",
        answer:
          "It is a moderate trek. You walk from Govindghat to the base village of Ghangaria (around 9–10 km), then day-trek into the valley. Reasonable fitness and acclimatisation at Joshimath beforehand make it very doable for most travellers.",
      },
      {
        question: "Do you need a permit for the Valley of Flowers?",
        answer:
          "Yes. It is a national park with a paid entry permit, fixed timings, and no overnight stays or camping inside. You enter for the day from Ghangaria and return the same evening.",
      },
      {
        question: "Where do you stay near the Valley of Flowers?",
        answer:
          "At Ghangaria, the small base village, which has basic guesthouses. There is no accommodation inside the valley itself, so all visits are day trips from Ghangaria.",
      },
    ],
  },
  {
    slug: "coorg-weekend-road-trip-guide",
    title: "A Coorg Weekend Road Trip: Coffee Hills and Ghat Drives",
    dek: "A relaxed two-day Coorg route from Bengaluru — coffee estates, waterfalls, and the green Western Ghats, with honest monsoon notes.",
    category: "road-trips",
    destination: "coorg",
    region: "Karnataka, India",
    publishedAt: "2026-06-04",
    readingTime: "6 min read",
    difficulty: "Easy",
    terrain: "Highways, coffee-estate lanes and gentle ghat roads",
    bestVehicle: "Car or a comfortable touring motorcycle",
    bestSeason: "October to March",
    leadMagnet: "Weekend Road-Trip Budget Sheet",
    route: {
      title: "Coorg weekend route orientation map",
      embedUrl:
        "https://www.google.com/maps?q=Bengaluru%20Madikeri%20Abbey%20Falls%20Dubare%20Coorg%20Karnataka&output=embed",
      stops: ["Bengaluru", "Madikeri", "Abbey Falls", "Dubare", "Nisargadhama"],
      warnings: [
        "Estate lanes get slippery in monsoon",
        "Leeches are common on wet plantation walks",
        "Fuel up in Madikeri before remote estate stays",
      ],
    },
    image: "/images/coorg-coffee-estate-road.jpg",
    imageAlt: "Wet coffee estate road curving through misty Coorg plantations",
    tags: ["Coorg", "Road trips", "Karnataka", "Western Ghats", "Weekend travel", "Coffee"],
    sections: [
      {
        heading: "An easy weekend from Bengaluru",
        body: [
          "Coorg is the classic green weekend from Bengaluru — about five to six hours of comfortable driving into Karnataka's coffee hills. It is gentle, scenic, and forgiving for first-time road-trippers: good roads, plenty of estate homestays, and no serious altitude or rough terrain to worry about.",
          "The trick to enjoying it is to slow down. Coorg is not a checklist of viewpoints; it is mist over coffee rows, a slow plantation walk, and long meals of Kodava food. Pick a homestay you like and let the weekend unfold around it.",
        ],
      },
      {
        heading: "A simple two-day route",
        body: [
          "Day one works best as a Madikeri day: Raja's Seat for the sunset, Abbey Falls, the Omkareshwara temple, and a coffee-estate homestay to settle into. On day two, head out to the Dubare elephant camp on the Cauvery, the river island of Nisargadhama, and a guided spice-and-coffee plantation walk before the drive home.",
          "Add Talacauvery, the source of the Cauvery, or the Tibetan settlement and golden temple at Bylakuppe if you have a longer weekend and want a third anchor.",
        ],
      },
      {
        heading: "Monsoon notes",
        body: [
          "Coorg in the monsoon (June to September) is at its most beautiful and its most demanding: estate lanes turn slippery, plantation walks come with leeches, and rain can settle in for hours. It is worth it for the green, but pack rain gear, anti-leech socks, and footwear with grip, and drive the wet ghat sections gently.",
          "For easy, clear conditions, October to March is the comfortable window — cool, green, and ideal for a relaxed first road trip.",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Coorg from Bengaluru by road?",
        answer:
          "Madikeri, the main town in Coorg, is about 250 km from Bengaluru — roughly five to six hours of comfortable driving on good roads, making it an ideal weekend trip.",
      },
      {
        question: "What is the best time to visit Coorg?",
        answer:
          "October to March for cool, clear weather and easy driving. June to September brings lush monsoon greenery but heavier rain, slippery estate lanes, and leeches on plantation walks.",
      },
      {
        question: "Is Coorg good for a first road trip?",
        answer:
          "Yes. The roads are good, the distances are short, the terrain is gentle, and there are plenty of estate homestays. It is one of the easiest and most rewarding weekend road trips in South India.",
      },
    ],
  },
  {
    slug: "goa-beyond-the-beaches-cultural-guide",
    title: "Goa Beyond the Beaches: Old Churches, Spice Farms and the Portuguese Interior",
    dek: "How to spend time in Goa away from the beach strip — the Latin Quarter, Old Goa's UNESCO churches, spice farms near Ponda, and the inland roads south.",
    category: "culture-history",
    destination: "goa",
    region: "Goa, India",
    publishedAt: "2026-06-04",
    readingTime: "7 min read",
    bestSeason: "November to February",
    image: "/images/goa-heritage-lanes.jpg",
    imageAlt: "Colorful Portuguese-era houses and a white church on a quiet Goan heritage lane",
    tags: ["Goa", "Portuguese heritage", "Culture", "Churches", "India"],
    sections: [
      {
        heading: "Old Goa before the tour buses",
        body: [
          "Arrive at the Basilica of Bom Jesus and Sé Cathedral before 9 a.m. The UNESCO complex is nearly empty in the first hour, the light is soft, and the scale of the buildings — built to impress a colonial frontier — reads clearly without the noise of groups. The Archaeology Museum beside the Convent of St. Francis of Assisi is undervisited and worth 30 minutes.",
          "Fontainhas, Panaji's Latin Quarter, is where Goa's Portuguese domestic architecture survives in real use: ochre and indigo houses on narrow lanes, tile-fronted storefronts, a corner chapel, and residents who have lived here for generations. It photographs well and feels genuinely inhabited — neither a museum nor a tourist trap.",
        ],
      },
      {
        heading: "Spice farms: choose carefully",
        body: [
          "The organised spice-farm tours near Ponda have become performances. The best visits are at smaller working farms that focus on agroforestry: cardamom, vanilla, peppercorns, and nutmeg growing together under a canopy, with a Konkani lunch and a guide who can explain how the plantation economy shaped Goa's interior.",
          "Ask your accommodation to recommend a farm they trust rather than booking through a hotel desk. The difference between a genuine agricultural visit and a staged show is significant.",
        ],
      },
      {
        heading: "Interior roads worth taking",
        body: [
          "The best Goa roads are not on the coast. The route from Ponda through Quepem down to Palolem passes temples, laterite quarries, and small towns that look nothing like beach Goa. The south coast road between Betul and Agonda, through old fishing villages, is one of the most rewarding rides in coastal India.",
          "Hire a two-wheeler and treat the route as loose. You are not hitting viewpoints; you are reading the landscape at a pace that makes it legible.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to book Old Goa churches in advance?",
        answer:
          "No. The Basilica of Bom Jesus and Sé Cathedral are free to enter and open daily. Arrive before 9 a.m. to avoid organised tour groups.",
      },
      {
        question: "Are spice farm tours worth visiting in Goa?",
        answer:
          "Only if you choose a smaller farm with a genuine agricultural focus. The large commercial ones feel staged — ask your accommodation for a personal recommendation.",
      },
      {
        question: "What is the best base for exploring Goa's interior?",
        answer:
          "Panaji is ideal: central, walkable, and on the Mandovi River. From there you can reach Old Goa in 10 minutes and Ponda spice farms in 30 minutes by two-wheeler.",
      },
    ],
  },
  {
    slug: "goa-coastal-road-trip-guide",
    title: "Goa Road Trip: The Coastal Route, Old Goa and the Quiet Northern Beaches",
    dek: "A practical two-day Goa route by two-wheeler — from the Latin Quarter to the northern beaches, with honest notes on traffic, parking and crowd timing.",
    category: "road-trips",
    destination: "goa",
    region: "Goa, India",
    publishedAt: "2026-06-04",
    readingTime: "6 min read",
    difficulty: "Easy",
    terrain: "Coastal highway, village roads and ghat lanes",
    bestVehicle: "Two-wheeler (scooter or motorcycle)",
    bestSeason: "November to February",
    image: "/images/goa-coastal-road.jpg",
    imageAlt: "Scooter riding along a coconut-lined Goan coastal village road",
    tags: ["Goa", "Road trips", "Coastal roads", "India", "Weekend travel"],
    sections: [
      {
        heading: "Why two wheels work better than four",
        body: [
          "Goa's village roads are narrow, its beach parking is chaotic, and a two-wheeler lets you stop anywhere — outside a bakery, at a fishing harbour at dawn, on a causeway bridge with the estuary below. Most visitors hire a scooter from their accommodation. Check the brakes, tyres, and mirrors before you ride out.",
          "A valid Indian driving licence covers a gearless scooter. For a gear motorcycle you need a licence that covers it. Wear a helmet: it is the law and the sensible choice on roads that mix local speed with tourist unfamiliarity.",
        ],
      },
      {
        heading: "Day one: Panaji and Old Goa",
        body: [
          "Start in Fontainhas before 9 a.m., then cross the Mandovi bridge to Old Goa. An hour at the Basilica and Sé Cathedral complex is enough for the context; the Archaeological Museum beside the old convent is undervisited and worth 30 minutes.",
          "Ride back via the riverside road to Miramar beach for a walk, then continue south or north depending on where you are staying. The Panjim fish market at Caculo Island is best on a weekday morning.",
        ],
      },
      {
        heading: "Day two: north Goa beaches",
        body: [
          "Calangute and Baga are large and busy — fine for a look but not for peace. Anjuna and Vagator have more character; Morjim is quieter still, and Arambol at the far north has the longest stretch of beach with almost no development behind it.",
          "The Wednesday Anjuna flea market and Saturday Arpora night market are both worth a half-day if your dates align. Time the Vagator cliffs for sunset rather than midday.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Goa safe for solo two-wheeler rides?",
        answer:
          "Yes, with standard care. Wear a helmet, avoid unlit village lanes after dark, and check your hire bike's brakes and tyres before you start. Carry your licence.",
      },
      {
        question: "When is Goa least crowded?",
        answer:
          "Monsoon (June to September) has very few tourists and green, quiet roads. The Christmas–New Year fortnight is the most crowded and most expensive period of the year.",
      },
    ],
  },
  {
    slug: "meghalaya-root-bridges-waterfalls-guide",
    title: "Meghalaya's Living Root Bridges and Waterfalls: A First-Timer's Guide",
    dek: "How to visit Cherrapunji's double-decker root bridge, Nohkalikai Falls, and Mawlynnong without getting lost — practical planning for Indian travellers.",
    category: "india-travel",
    destination: "meghalaya",
    region: "Meghalaya, Northeast India",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    bestSeason: "October to May",
    image: "/images/northeast-root-bridge.jpg",
    imageAlt: "Double-decker living root bridge over a forest stream in Meghalaya",
    tags: ["Meghalaya", "Root bridges", "Northeast India", "Cherrapunji", "Waterfalls"],
    sections: [
      {
        heading: "The double-decker root bridge: what to expect",
        body: [
          "The most visited root bridge is the double-decker near Nongriat village, reached by descending roughly 3,500 steps from Tyrna village — about 40 minutes downhill, 60 to 90 minutes back up. There is no vehicle access. Go early: by 10 a.m. the trail has tour groups and the quiet is gone.",
          "The bridge itself and the natural pool beneath it are best in the morning light. In the monsoon the waterfall below is enormous but the stone steps are very slippery — descend carefully and wear footwear with grip. A local guide is helpful but not mandatory.",
        ],
      },
      {
        heading: "Nohkalikai Falls and Mawsmai Cave",
        body: [
          "Nohkalikai is India's tallest plunge waterfall at 340 metres. The viewpoint is 2 km from Cherrapunji town; June to September brings it to full force. Mawsmai Cave nearby is a short walk-through cavern — good lighting, manageable narrow sections, and no technical equipment needed.",
          "Both can be done as a half-day loop from Cherrapunji town with a hired vehicle. Allow a full day if you add the Dawkī river and the Nohwet viewpoints overlooking the Bangladesh plains.",
        ],
      },
      {
        heading: "Mawlynnong: Asia's cleanest village",
        body: [
          "Mawlynnong, 90 km east of Shillong, earns its reputation: clean lanes, bamboo dustbins at every turn, a tree-house viewing platform above the plains, and a village guesthouse that lets you see it before the day visitors arrive.",
          "The Dawkī River, 10 km further south, has water so clear the boats appear to float on nothing. The border crossing here sees very little tourist traffic compared to Cherrapunji, and the drive down from Mawlynnong is one of the most scenic in Meghalaya.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need an Inner Line Permit for Meghalaya?",
        answer:
          "No. Indian citizens do not need an Inner Line Permit for Meghalaya. Permits are required for Arunachal Pradesh and Manipur, so check if you extend your trip to neighbouring states.",
      },
      {
        question: "How do I reach Cherrapunji from Shillong?",
        answer:
          "About 55 km (1.5 to 2 hours) by road. Hire a car from Shillong for flexibility, or take a shared taxi from the Police Bazar stand. There is no direct bus service.",
      },
      {
        question: "Is Meghalaya worth visiting in the monsoon?",
        answer:
          "Yes, but with preparation. It is the wettest region in India — waterfalls are at full force and the green is extraordinary, but roads can flood and the root-bridge trail becomes very slippery. October to May is safer and logistically easier.",
      },
    ],
  },
  {
    slug: "shillong-khasi-hills-first-timer-guide",
    title: "Shillong and the Khasi Hills: A First-Timer's Route Guide",
    dek: "What to do in Shillong beyond the tourist stops — the food scene, local music, Umiam Lake and how to use the city as a base for the rest of Meghalaya.",
    category: "travel-guides",
    destination: "meghalaya",
    region: "Meghalaya, Northeast India",
    publishedAt: "2026-06-04",
    readingTime: "6 min read",
    bestSeason: "October to May",
    image: "/images/northeast-root-bridge.jpg",
    imageAlt: "Mountain road winding through green Meghalaya hills",
    tags: ["Meghalaya", "Shillong", "Northeast India", "Travel guides"],
    sections: [
      {
        heading: "Shillong as a base",
        body: [
          "Shillong sits at 1,500 m on the Shillong Plateau and has a character distinct from most Indian hill towns: a long rock-music tradition, a Khasi food scene worth exploring, and a colonial-era core around Ward's Lake and Police Bazar. Most visitors transit through it too quickly.",
          "Spend two nights. Walk Bara Bazar in the morning for local produce and bamboo crafts. Eat jadoh (red rice cooked in pork broth) and smoked pork at a local restaurant. In the evening, Shillong's live-music venues are genuine — the city has produced some of India's best rock musicians.",
        ],
      },
      {
        heading: "Umiam Lake and Elephant Falls",
        body: [
          "Umiam Lake, 17 km north of Shillong, is a large reservoir in a green bowl of hills — peaceful early in the morning before the tour buses arrive. Kayaks and rowing boats are available for hire. The drive along the NH6 with the lake below is one of the better approaches into the city.",
          "Elephant Falls, 3 km from the centre, is a three-tier waterfall on a short forest walk — accessible enough to combine with a morning Shillong walk without losing the whole day.",
        ],
      },
      {
        heading: "Day trips from Shillong",
        body: [
          "Cherrapunji is 55 km (a day trip), Mawlynnong is 80 km (a long day trip or overnight), and the Dawkī river is 95 km (3 hours). A hired car from Police Bazar gives the most flexibility for these distances.",
          "If you plan the Nongriat root-bridge overnight, arrange with the village homestay in advance — there are only a few rooms and the path down is too steep and slippery to attempt in the dark without a guide.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Shillong cold? What should I pack?",
        answer:
          "It sits at 1,500 m, so it is cool year-round. December to February temperatures drop to 5–10°C at night. Carry a light fleece or jacket even in summer. Rain gear is useful most of the year.",
      },
      {
        question: "What food should I try in Shillong?",
        answer:
          "Jadoh (red rice with pork), doh-khlieh (pork salad with onion), tungrymbai (fermented soybean stew), and smoked pork with akhuni. Start with jadoh from a market stall — it is the everyday staple and it is excellent.",
      },
    ],
  },
  {
    slug: "nepal-guide-indian-travellers",
    title: "Nepal for Indian Travellers: No Passport, Pokhara and the Poon Hill Trek",
    dek: "Indian citizens need only a valid ID card to enter Nepal — here is how to plan Kathmandu, Pokhara and the Poon Hill trek in 7 to 10 days.",
    category: "international-travel",
    destination: "nepal",
    region: "Nepal",
    publishedAt: "2026-06-04",
    readingTime: "9 min read",
    bestSeason: "October to November",
    image: "/images/nepal-himalayan-temple-view.jpg",
    imageAlt: "Nepal temple rooftops and prayer flags overlooking a Himalayan valley",
    tags: ["Nepal", "International travel", "Trekking", "Poon Hill", "Kathmandu"],
    sections: [
      {
        heading: "What Indian travellers need to know before they go",
        body: [
          "Indian citizens can enter Nepal with a valid Aadhaar card, passport, or voter ID. No visa is required, no fee, and the border process is quick. Indian rupees in denominations up to ₹100 are accepted widely; carry Nepalese rupees for smaller purchases and out-of-city travel.",
          "The easiest entry is by air to Tribhuvan International Airport, Kathmandu. Direct flights run from Delhi, Mumbai, Kolkata, and Bengaluru, typically 1.5 to 2 hours. Buses from Gorakhpur and Sunauli are slower but viable for travellers coming from North India overland.",
        ],
      },
      {
        heading: "Kathmandu: what is worth your time",
        body: [
          "Pashupatinath at dawn, before tour groups arrive, is one of the most affecting religious experiences in South Asia — cremations on the ghats of the Bagmati River, sadhus in the courtyards, and a presence that most Indian temple towns have lost. Go with a local guide who can explain what you are seeing.",
          "Boudhanath stupa (a living Tibetan Buddhist settlement) and Swayambhunath (the Monkey Temple above the valley) are both worth a morning. Bhaktapur Durbar Square, 13 km east, is the best-preserved medieval city in Nepal — arrive before 10 a.m.",
        ],
      },
      {
        heading: "Pokhara and the Poon Hill trek",
        body: [
          "Pokhara is 200 km west of Kathmandu (7-hour tourist bus or 25-minute domestic flight). It sits on Phewa Lake with the Annapurna range directly overhead. The reflections at dawn on the lake are exact, and the town itself is relaxed and well set-up for trekkers.",
          "The Poon Hill trek (the Ghorepani loop) is 3 to 4 days, requires moderate fitness, has guesthouses at every camp, and tops out at 3,210 m for a 360° Himalayan panorama. A TIMS card and ACAP permit are required — buy them in Pokhara before the trailhead at Nayapul.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can Indian citizens travel to Nepal without a passport?",
        answer:
          "Yes. A valid Aadhaar card, voter ID, or passport all work at the border. There is no visa requirement and no fee for Indian citizens.",
      },
      {
        question: "Is the Poon Hill trek suitable for beginners?",
        answer:
          "Yes, with average fitness. The trail has guesthouses (tea houses) at every camp, the altitude tops at 3,210 m, and a local guide is helpful but not mandatory. Spend one day acclimatising in Pokhara first.",
      },
      {
        question: "What is the best time to visit Nepal?",
        answer:
          "October to November for clear skies and mountain views. March to April for rhododendrons in bloom. Avoid June to September (monsoon, leeches on the trail) and December to January (cold, some high passes snowed in).",
      },
    ],
  },
  {
    slug: "kathmandu-valley-3-days-guide",
    title: "Kathmandu Valley in 3 Days: Temples, Durbar Squares and the Road to Nagarkot",
    dek: "How to use 72 hours in the Kathmandu Valley well — Pashupatinath, Boudhanath, Bhaktapur and the mountain sunrise at Nagarkot.",
    category: "travel-guides",
    destination: "nepal",
    region: "Kathmandu Valley, Nepal",
    publishedAt: "2026-06-04",
    readingTime: "6 min read",
    bestSeason: "October to November",
    image: "/images/kathmandu-valley-temples.jpg",
    imageAlt: "Kathmandu Valley temple square with carved wood, stupa and butter lamps",
    tags: ["Nepal", "Kathmandu", "Travel guides", "Temples", "International travel"],
    sections: [
      {
        heading: "Day one: the spiritual circuit",
        body: [
          "Begin at Pashupatinath by 6 a.m. for the dawn aarti and the cremation ghats before the tour groups arrive. An hour here with a guide who can explain the ritual context is more valuable than a full day at any museum. The Deupatan neighbourhood surrounding the temple complex is worth a slow walk after.",
          "Boudhanath stupa, 5 km north-east, is the largest in Nepal and a living Tibetan settlement. Circumambulate clockwise, stop at a rooftop café above the stupa, and return for the evening puja if you can time it — the butter lamps and chanting at dusk are one of Kathmandu's best moments.",
        ],
      },
      {
        heading: "Day two: Bhaktapur and Patan",
        body: [
          "Bhaktapur Durbar Square is the best-preserved medieval city in the valley. The 55-Window Palace, the Nyatapola temple, and the pottery square are all within a 20-minute walk. Arrive before 10 a.m. and the square is quiet. The entry fee is charged at the city gates.",
          "Patan, 5 km south of Kathmandu, has a more residential feel: the Durbar Square is dense with temples and the old streets are lined with artisan workshops making woodwork, metalwork, and thangka paintings. The Patan Museum inside the old palace is one of the best in Nepal.",
        ],
      },
      {
        heading: "Day three: Nagarkot sunrise",
        body: [
          "Nagarkot, 32 km east of Kathmandu at 2,100 m, is the most accessible sunrise viewpoint for the full Himalayan panorama. Check in the evening before, stay overnight, and walk to the viewing tower by 5 a.m. In a clear October or November morning you can see from Everest and Kangchenjunga to the full Annapurna–Manaslu range.",
          "Cloud builds from the valleys by 8 a.m., so the early start is not optional. The drive back to Kathmandu winds down through terraced fields and makes a good final morning in the valley.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is Kathmandu safe for solo travellers?",
        answer:
          "Yes. The standard city cautions apply — watch your valuables in the Durbar Squares and around the stupas where there are crowds. The tourist areas are well-patrolled.",
      },
      {
        question: "Do I need a guide for Kathmandu?",
        answer:
          "Not required, but a half-day guide for Pashupatinath makes a significant difference — the ritual context is complex and easy to misread without explanation. Most guesthouses in Thamel can arrange one.",
      },
    ],
  },
  {
    slug: "kashmir-summer-guide-dal-lake-gulmarg",
    title: "Kashmir in Summer: Dal Lake, Gulmarg Meadows and the Drive to Sonamarg",
    dek: "How to plan a Kashmir summer trip — houseboat logistics, the Gulmarg gondola and the road to Sonamarg's glaciers — with honest notes on crowds and permit areas.",
    category: "india-travel",
    destination: "kashmir",
    region: "Jammu & Kashmir, India",
    publishedAt: "2026-06-04",
    readingTime: "8 min read",
    bestSeason: "April to June",
    image: "/images/kashmir-dal-lake-summer.jpg",
    imageAlt: "Dal Lake shikaras and houseboats below snow-capped Kashmir mountains",
    tags: ["Kashmir", "Dal Lake", "Gulmarg", "India", "Himalayan travel"],
    sections: [
      {
        heading: "Dal Lake and the houseboat question",
        body: [
          "Staying on a Dal Lake houseboat is the standard Kashmir experience and a genuinely varied one. Quality differs enormously between boats — book through a recommended guesthouse or a trusted agent rather than accepting an unsolicited offer at the airport or bus stand. A mid-range boat with an attached bathroom and honest owner is better than a luxury boat booked through an intermediary.",
          "A shikara ride at dawn, when the floating gardens are active and the mountains are reflected in the still water, is worth the early alarm. The evening light on the lake from the Hazratbal side is equally strong. Budget an overnight on the lake for at least one night, and resist the push to pack the day with organised activities.",
        ],
      },
      {
        heading: "Gulmarg: meadow and gondola",
        body: [
          "Gulmarg is 56 km from Srinagar (about 1.5 hours by hired car). The gondola runs in two stages: to the Kongdori plateau (2,600 m) and then to Afarwat peak (3,980 m). The upper stage is crowded in July and August; in June the wildflower meadow is at its best and the crowds are lighter.",
          "For most summer visitors the lower gondola stage gives the best views without requiring high-altitude fitness. In winter, the upper slopes are used for skiing — one of the few accessible ski areas in India.",
        ],
      },
      {
        heading: "The road to Sonamarg",
        body: [
          "Sonamarg (3,000 m), 87 km northeast of Srinagar, sits at the edge of the Himalayan snowline and is the trailhead for the Thajiwas Glacier walk. The drive from Srinagar through the Sindh Valley — the river running alongside the road most of the way — is one of Kashmir's best drives.",
          "Horses and ponies take visitors across the glacier in summer. It is commercial and unhurried rather than a serious trekking experience, but the landscape is dramatic and the scale of the valley makes the effort worth it.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it safe to travel to Kashmir as a tourist?",
        answer:
          "Srinagar, Gulmarg, Pahalgam, and Sonamarg are established tourist circuits with full infrastructure for visitors. Check current travel advisories and register with local authorities for any border-adjacent permit areas before you go.",
      },
      {
        question: "What is the best time for Kashmir?",
        answer:
          "April to June for tulips, wildflowers, and pleasant temperatures. December to February for snow at Gulmarg and Pahalgam. July to August is peak tourist season — crowded and expensive, but green.",
      },
      {
        question: "Do Dal Lake houseboats have proper bathrooms?",
        answer:
          "Most established houseboats have attached bathrooms with hot water. Confirm amenities directly when booking — quality varies significantly between budget and mid-range boats.",
      },
    ],
  },
  {
    slug: "kashmir-valley-drive-srinagar-pahalgam",
    title: "Driving Kashmir: The Route from Srinagar to Pahalgam Through the Valley",
    dek: "A day-long drive through the Kashmir Valley — saffron fields at Pampore, the Awantipora ruins, Anantnag and the Lidder River valley into Pahalgam.",
    category: "road-trips",
    destination: "kashmir",
    region: "Jammu & Kashmir, India",
    publishedAt: "2026-06-04",
    readingTime: "6 min read",
    difficulty: "Easy",
    terrain: "National highway and valley roads",
    bestVehicle: "Car with local driver recommended",
    bestSeason: "April to June",
    image: "/images/kashmir-valley-drive.jpg",
    imageAlt: "Kashmir valley road following a river toward snow-capped mountains",
    tags: ["Kashmir", "Road trips", "Pahalgam", "India", "Valley drives"],
    sections: [
      {
        heading: "The Srinagar to Pahalgam route",
        body: [
          "Pahalgam is 96 km southeast of Srinagar on the NH44 — about 2.5 to 3 hours by car through Pampore, Awantipora, and Anantnag. Leave Srinagar by 8 a.m. to reach Pahalgam before midday and have the afternoon for the Lidder valley and the Betaab Valley gorge.",
          "A local driver who knows the valley adds knowledge of the saffron farms, the temple ruins, and the roadside dhabas that make the drive more than a transit. The road is comfortable but benefit from someone who knows where to stop.",
        ],
      },
      {
        heading: "Pampore: the saffron fields",
        body: [
          "Pampore, 13 km from Srinagar, is the saffron capital of India. In October and early November the purple flowers cover the fields at dawn in a colour that photographs cannot fully represent. A 20-minute stop at a working saffron farm — to understand the labour behind the world's most expensive spice — is worth it on any drive.",
          "Outside harvest season the fields are green and unremarkable, but a saffron cooperative in Pampore town will sell genuine Kashmiri saffron directly. The price is higher than bazaar saffron but the quality is verifiable.",
        ],
      },
      {
        heading: "Awantipora and the valley south",
        body: [
          "The Awantipora temple ruins, 28 km from Srinagar, are a 10th-century Shahi Hindu temple complex beside the highway — undercrowded, photogenic at morning light, and a useful stop for understanding the pre-Islamic history of the Kashmir Valley before the major Islamic architectural period that followed.",
          "Anantnag has good local food and a small market worth 15 minutes before the final stretch to Pahalgam. The Lidder River accompanies the road the last 28 km — the valley narrows and the scale changes.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need a local driver for the Srinagar to Pahalgam route?",
        answer:
          "Not strictly required — the NH44 is a well-maintained national highway. But a local driver adds knowledge of the saffron farms, temple stops, and best food halts that make the route more than a transit.",
      },
      {
        question: "What is Pahalgam like in summer?",
        answer:
          "Green, cool, and lively in April to June. The meadows are flowering, the Lidder River runs fast with snowmelt, and the horse rides to Baisaran are fully open. July to August is the Amarnath yatra season — the town is busy and accommodation fills fast.",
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
  "video-western-ghats-monsoon-ride": {
    bestFor: "Viewers inspired by rain-road visuals who need safety, timing, and route realism before riding.",
    avoidIf: "You are a new rider, your rain gear is untested, or you need guaranteed clear views.",
    idealDuration: "One focused ghat day or a 2-day loop with conservative return timing.",
    bestSeason: "July to September for full monsoon mood; October for easier riding and clearer stops.",
    budget: "INR 2,500-10,000 per person depending on fuel split, stay, food, and gear gaps.",
    transport: "Rain-ready motorcycle for experienced riders; self-drive car for families or mixed groups.",
    decision: "Watch for inspiration, then plan by visibility, exit points, and fatigue rather than distance.",
    nextSteps: [
      "Choose one ghat section instead of stacking several.",
      "Mark turn-back points before starting.",
      "Pack dry layers, anti-fog prep, and waterproof storage.",
    ],
  },
  "video-kannur-theyyam-night": {
    bestFor: "Cultural travellers and creators who want to witness Theyyam without treating it like a staged show.",
    avoidIf: "You need fixed timings, front-row control, flash photography, or guaranteed filming access.",
    idealDuration: "2-3 nights in Kannur or Kasaragod to allow shrine-calendar and late-night uncertainty.",
    bestSeason: "October to April, but the exact date depends on each shrine calendar.",
    budget: "INR 6,000-20,000 per person for homestay, local host, food, and night transfers.",
    transport: "Car or two-wheeler arranged through a local host who knows the shrine location.",
    decision: "The stronger experience comes from patience and respectful distance, not close-up footage.",
    nextSteps: [
      "Ask a local host which events welcome visitors.",
      "Wear modest clothing and avoid flash.",
      "Keep the next morning light because the ritual can run late.",
    ],
  },
  "video-ladakh-first-days-acclimatisation": {
    bestFor: "First-time Ladakh travellers who need permission to slow down before high passes.",
    avoidIf: "You plan to land in Leh and immediately drive to Khardung La, Nubra, or Pangong.",
    idealDuration: "Two nights in Leh before going higher; longer if symptoms appear.",
    bestSeason: "June to September for the classic Ladakh road-trip season.",
    budget: "INR 3,000-10,000 per person for the local rest phase before the larger route begins.",
    transport: "Walk locally and use short taxi rides only; save long drives for after acclimatisation.",
    decision: "A quiet first episode is the safety story: rest is the itinerary.",
    nextSteps: [
      "Keep arrival day free of commitments.",
      "Use local walks as a body check, not a sightseeing race.",
      "Move higher only after sleep, appetite, and energy feel normal.",
    ],
  },
  "video-first-international-thailand-confidence": {
    bestFor: "Indian travellers using a video to understand the first foreign airport, money, food, and transport day.",
    avoidIf: "You want only beach inspiration and are not ready to check documents or entry rules.",
    idealDuration: "Use it 2-4 weeks before travel, then rewatch the arrival steps before flying.",
    bestSeason: "November to February for easiest weather; shoulder months for lower prices.",
    budget: "INR 50,000-90,000 per person for a practical first week, depending on flights and stays.",
    transport: "Flights, airport rail or taxi, ride-hailing, ferries, and simple walking routes.",
    decision: "The trip becomes easy when day one is calm: documents, cash, internet, transport, food, sleep.",
    nextSteps: [
      "Confirm current entry rules from official sources.",
      "Save all documents offline and printed.",
      "Plan the first airport-to-stay transfer before booking activities.",
    ],
  },
  "video-goa-beyond-beaches-heritage-day": {
    bestFor: "Travellers who want a Goa video with neighbourhoods, churches, markets, and interiors instead of only beaches.",
    avoidIf: "You only want nightlife or resort time and do not plan to start early.",
    idealDuration: "One full day from early morning to late afternoon; add another day for slow interiors.",
    bestSeason: "November to February for comfort; monsoon for green, quieter roads with rain buffers.",
    budget: "INR 2,000-8,000 per person for local transport, meals, entry, guide, and spice-farm visit.",
    transport: "Two-wheeler for confident riders; taxi or car is better for families and non-riders.",
    decision: "Goa becomes richer when the route follows lived heritage before the beach sunset.",
    nextSteps: [
      "Reach Fontainhas before the lanes get busy.",
      "Visit Old Goa before tour buses arrive.",
      "Choose spice-farm visits through local recommendations.",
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
