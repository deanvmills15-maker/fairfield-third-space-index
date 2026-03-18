const DIMENSIONS = [
  { key: "noise",    label: "Noise Level",       icon: "🔊", lowLabel: "Silent", highLabel: "Loud" },
  { key: "seating",  label: "Available Seating",  icon: "💺", lowLabel: "Scarce", highLabel: "Plenty" },
  { key: "sunlight", label: "Natural Sunlight",   icon: "☀️", lowLabel: "Dark",   highLabel: "Bright" },
  { key: "traffic",  label: "Foot Traffic",        icon: "🚶", lowLabel: "Empty",  highLabel: "Busy" },
  { key: "outlets",  label: "Electric Outlets",    icon: "🔌", lowLabel: "None",   highLabel: "Everywhere" },
  { key: "wifi",     label: "WiFi Quality",        icon: "📶", lowLabel: "Weak",   highLabel: "Fast" },
  { key: "snacks",   label: "Drinks & Snacks",     icon: "☕", lowLabel: "None",   highLabel: "Full café" },
];

const LOCATIONS = [
  {
    id: 1,
    name: "DiMenna-Nyselius Library — Main Floor",
    lat: 41.2041,
    lng: -73.2372,
    scores: { noise: 3, seating: 8, sunlight: 7, traffic: 6, outlets: 8, wifi: 9, snacks: 2 },
    notes: {
      noiseType: "Low murmur of conversation, occasional phone buzzing. Quiet zones enforced on upper floors.",
      snackInfo: "Vending machines in the basement with chips, candy bars, and bottled water. No café on-site.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "movable",
      seatingDetail: "Mix of individual carrels, large tables with movable chairs, and lounge seating near the windows.",
      additionalNotes: "Printer/scanner stations on every floor. Reservable group study rooms on the 2nd and 3rd floors (book via LibCal). Gets packed during midterms and finals — arrive before 10 AM for guaranteed seating."
    }
  },
  {
    id: 2,
    name: "DiMenna-Nyselius Library — Silent 3rd Floor",
    lat: 41.2043,
    lng: -73.2369,
    scores: { noise: 1, seating: 6, sunlight: 8, traffic: 2, outlets: 7, wifi: 9, snacks: 0 },
    notes: {
      noiseType: "Enforced silence. Even whispered conversations get looks. Keyboard clacking is the dominant sound.",
      snackInfo: "No food or drinks allowed on this floor.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "fixed",
      seatingDetail: "Individual wooden carrels bolted to the floor, some window-facing desks. No group seating by design.",
      additionalNotes: "Best floor for deep-focus solo work. Natural light floods in from east-facing windows in the morning. Power strips under every carrel."
    }
  },
  {
    id: 3,
    name: "Barone Campus Center — Lower Level",
    lat: 41.2035,
    lng: -73.2385,
    scores: { noise: 7, seating: 9, sunlight: 3, traffic: 8, outlets: 5, wifi: 7, snacks: 9 },
    notes: {
      noiseType: "Constant buzz — people socializing, TV screens, music from events. Peak noise at lunch (11:30–1:30).",
      snackInfo: "Tully's food court (burgers, pizza, salads), Starbucks kiosk, grab-and-go fridge with sandwiches and drinks.",
      wifi: { network: "FairfieldGuest", password: "Open network, no password" },
      seatingType: "movable",
      seatingDetail: "Cafeteria-style tables and chairs, booths along the walls, scattered couches near the TV area.",
      additionalNotes: "Social hub of campus. Great for casual hangouts or group meals. Not ideal for focused study — too many distractions. Outlets mostly along walls. Student org bulletin boards and event flyers everywhere."
    }
  },
  {
    id: 4,
    name: "Barone Campus Center — Upper Lounge",
    lat: 41.2037,
    lng: -73.2382,
    scores: { noise: 5, seating: 6, sunlight: 6, traffic: 5, outlets: 4, wifi: 7, snacks: 4 },
    notes: {
      noiseType: "Moderate. Conversations carry across the open space, but calmer than downstairs.",
      snackInfo: "One vending machine. Close proximity to Tully's downstairs.",
      wifi: { network: "FairfieldGuest", password: "Open network, no password" },
      seatingType: "movable",
      seatingDetail: "Soft armchairs, a few round tables with stackable chairs. Can rearrange for group work.",
      additionalNotes: "Often overlooked — less crowded than the lower level. Good natural light from skylights. Sometimes used for club meetings in the evening."
    }
  },
  {
    id: 5,
    name: "Quick Center for the Arts — Lobby",
    lat: 41.2050,
    lng: -73.2395,
    scores: { noise: 2, seating: 4, sunlight: 9, traffic: 3, outlets: 2, wifi: 6, snacks: 1 },
    notes: {
      noiseType: "Very quiet between events. Occasional echoes in the high-ceilinged lobby. Can hear rehearsals faintly.",
      snackInfo: "Small concession stand only open during performances. Water fountain near restrooms.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "fixed",
      seatingDetail: "Upholstered benches and a handful of lobby chairs. Not designed for laptop work.",
      additionalNotes: "Beautiful architecture with floor-to-ceiling windows. Peaceful atmosphere perfect for reading or thinking. Limited practical amenities for extended study sessions. Check performance schedule — lobby gets busy before shows."
    }
  },
  {
    id: 6,
    name: "Jazzman's Café (BCC)",
    lat: 41.2034,
    lng: -73.2388,
    scores: { noise: 5, seating: 5, sunlight: 4, traffic: 6, outlets: 6, wifi: 7, snacks: 10 },
    notes: {
      noiseType: "Coffee shop ambient — espresso machine hissing, low music, steady conversation.",
      snackInfo: "Full coffee menu (lattes, cold brew, seasonal drinks), pastries, muffins, bagels, pre-made sandwiches. Accepts Stag Bucks.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "movable",
      seatingDetail: "Small round café tables, a long communal counter with stools, and a few armchairs.",
      additionalNotes: "Best coffee on campus. Cozy and warm in winter. Outlets along the counter and walls. Gets a line around 9 AM and 2 PM. Good for solo study with headphones or a casual 1-on-1 meeting."
    }
  },
  {
    id: 7,
    name: "Donnarumma Hall — Student Lounge",
    lat: 41.2028,
    lng: -73.2370,
    scores: { noise: 4, seating: 5, sunlight: 5, traffic: 4, outlets: 6, wifi: 8, snacks: 2 },
    notes: {
      noiseType: "Moderate — students coming and going between classes. Quieter in the evenings.",
      snackInfo: "Vending machines with sodas and snacks in the hallway.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "movable",
      seatingDetail: "Couches, armchairs, and a few tables with rolling chairs. Can be rearranged.",
      additionalNotes: "Located in a science/business building so the crowd tends to be focused. Whiteboards on the wall are great for group brainstorming. Quiet after 5 PM when classes end."
    }
  },
  {
    id: 8,
    name: "Kelley Center — Presentation Hall Lobby",
    lat: 41.2045,
    lng: -73.2360,
    scores: { noise: 2, seating: 4, sunlight: 6, traffic: 3, outlets: 3, wifi: 7, snacks: 0 },
    notes: {
      noiseType: "Very quiet. Occasional footsteps. Almost no ambient noise between scheduled events.",
      snackInfo: "No food or drinks available. Nearest options are in Barone Campus Center.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "fixed",
      seatingDetail: "A few padded benches and built-in ledge seating. Not designed for extended laptop work.",
      additionalNotes: "Hidden gem for a quick study session or phone call. Large windows face the quad. Empty most of the day except during scheduled talks or orientations."
    }
  },
  {
    id: 9,
    name: "Grauert Field — Bleachers & Perimeter",
    lat: 41.2060,
    lng: -73.2345,
    scores: { noise: 4, seating: 3, sunlight: 10, traffic: 4, outlets: 0, wifi: 3, snacks: 1 },
    notes: {
      noiseType: "Outdoor ambient — wind, birds, distant sports practice. Loud during games.",
      snackInfo: "Concession stand open only during events. Otherwise bring your own.",
      wifi: { network: "FairfieldOutdoor", password: "Spotty coverage, barely usable" },
      seatingType: "fixed",
      seatingDetail: "Metal bleacher seating. A few benches along the walking path. Bring a blanket for the grass.",
      additionalNotes: "Best spot on campus for fresh air and sunshine. Zero outlets — bring a full charge. WiFi is essentially non-existent. Great for reading physical books, brainstorming on paper, or just decompressing between classes."
    }
  },
  {
    id: 10,
    name: "Egan Chapel — Back Pews",
    lat: 41.2048,
    lng: -73.2378,
    scores: { noise: 1, seating: 7, sunlight: 6, traffic: 1, outlets: 1, wifi: 5, snacks: 0 },
    notes: {
      noiseType: "Near-total silence. Occasional organ practice or quiet prayer. Reverent atmosphere.",
      snackInfo: "No food or drinks allowed inside.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "fixed",
      seatingDetail: "Wooden pews with kneelers. Surprisingly comfortable for reading. No table surfaces.",
      additionalNotes: "The quietest spot on campus, bar none. Stained glass windows provide beautiful filtered light. Respectful environment — keep phone on silent. Good for reflective reading or writing, not for group work. One outlet near the back entrance."
    }
  },
  {
    id: 11,
    name: "RecPlex — Upstairs Track Overlook",
    lat: 41.2055,
    lng: -73.2335,
    scores: { noise: 6, seating: 3, sunlight: 7, traffic: 5, outlets: 2, wifi: 6, snacks: 3 },
    notes: {
      noiseType: "Gym sounds — weights clanging, sneakers squeaking, music from speakers, occasional cheering.",
      snackInfo: "Vending machines near the entrance with protein bars, Gatorade, and water.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "fixed",
      seatingDetail: "A few benches and a ledge overlooking the courts. Not meant for studying.",
      additionalNotes: "Unconventional study spot. Some students like the background energy. Good for a quick review between workouts. Bring headphones if you want to focus. Natural light from the high windows."
    }
  },
  {
    id: 12,
    name: "Bannow Science Center — 2nd Floor Commons",
    lat: 41.2032,
    lng: -73.2365,
    scores: { noise: 3, seating: 6, sunlight: 5, traffic: 5, outlets: 7, wifi: 8, snacks: 1 },
    notes: {
      noiseType: "Low chatter between classes, quiet during class periods. Lab equipment hum in the background.",
      snackInfo: "One vending machine at the stairwell with basic snacks.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "movable",
      seatingDetail: "Round tables with lightweight chairs, a few high-top counters along the windows.",
      additionalNotes: "STEM students congregate here between labs. Good for impromptu study groups. Whiteboards available. Plenty of outlets along the counters. Empties out after 4 PM."
    }
  },
  {
    id: 13,
    name: "Fairfield Bookstore & Café",
    lat: 41.2030,
    lng: -73.2392,
    scores: { noise: 4, seating: 5, sunlight: 5, traffic: 5, outlets: 4, wifi: 7, snacks: 7 },
    notes: {
      noiseType: "Retail background — register beeping, light music, browsing customers.",
      snackInfo: "Small café counter with drip coffee, bottled drinks, packaged snacks, and campus merch.",
      wifi: { network: "FairfieldSecure", password: "Stags2024!" },
      seatingType: "movable",
      seatingDetail: "A handful of café tables near the drink counter. Can get cramped.",
      additionalNotes: "Good for a quick caffeine stop between classes. Limited long-term study potential due to small seating area. Grab a table early if you want to camp out. Textbook browsing as a procrastination bonus."
    }
  },
  {
    id: 14,
    name: "Bellarmine Hall — Front Lawn & Benches",
    lat: 41.2042,
    lng: -73.2400,
    scores: { noise: 3, seating: 4, sunlight: 9, traffic: 3, outlets: 0, wifi: 4, snacks: 0 },
    notes: {
      noiseType: "Peaceful outdoor sounds — birds, rustling leaves, distant campus activity.",
      snackInfo: "No food or drink nearby. Bring your own from Barone or Jazzman's.",
      wifi: { network: "FairfieldOutdoor", password: "Unreliable, plan for offline work" },
      seatingType: "fixed",
      seatingDetail: "Stone and wooden benches scattered along walkways. Flat lawn areas for sitting on the grass.",
      additionalNotes: "Iconic campus scenery — Bellarmine Hall makes a great backdrop. Perfect weather-dependent spot for light reading or journaling. No infrastructure for serious laptop work. Best in September/October and April/May."
    }
  },
  {
    id: 15,
    name: "Tully Dining Hall — Off-Peak Hours",
    lat: 41.2036,
    lng: -73.2380,
    scores: { noise: 6, seating: 10, sunlight: 4, traffic: 7, outlets: 3, wifi: 7, snacks: 8 },
    notes: {
      noiseType: "Clinking dishes, conversation, kitchen noise. Noticeably quieter outside 11:30–1:30 and 5–7 PM.",
      snackInfo: "Full meal plan dining: hot entrees, salad bar, deli, cereal station, desserts, fountain drinks, coffee.",
      wifi: { network: "FairfieldGuest", password: "Open network, no password" },
      seatingType: "movable",
      seatingDetail: "Long communal tables, round tables for 4–6, booths by the windows. All chairs are movable.",
      additionalNotes: "During off-peak hours (2–5 PM), the dining hall is surprisingly spacious and calm. Great for group project meetings where everyone needs a meal. Outlets are scarce — mostly along the back wall. Swipe access with meal plan required."
    }
  },
];

const PRESETS = {
  "solo-study":    { noise: 0, seating: 0, sunlight: 0, traffic: 0, outlets: 5, wifi: 7, snacks: 0 },
  "group-work":    { noise: 0, seating: 6, sunlight: 0, traffic: 0, outlets: 4, wifi: 6, snacks: 0 },
  "chill-hangout":  { noise: 0, seating: 5, sunlight: 0, traffic: 0, outlets: 0, wifi: 0, snacks: 5 },
  "caffeine-run":  { noise: 0, seating: 0, sunlight: 0, traffic: 0, outlets: 3, wifi: 5, snacks: 7 },
};
