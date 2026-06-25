export interface Innovation {
  id: string;
  name: string;
  shortName: string;
  civilization: string;
  era: string;
  description: string;
  impact: string;
  featured?: boolean;
}

export const innovations: Innovation[] = [
  // ── Ancient India ─────────────────────────────────────────────────────────
  {
    id: "india-zero",
    name: "Zero & the Decimal System",
    shortName: "Zero",
    civilization: "Ancient India",
    era: "628 CE",
    description:
      "Brahmagupta formalized the concept of zero as a number with its own arithmetic properties, embedding it within the decimal positional system that Indian mathematicians had developed over centuries.",
    impact:
      "Without zero, modern computing, algebra, and digital technology could not exist. Every number in today's world flows through this single ancient idea.",
    featured: true,
  },
  {
    id: "india-surgery",
    name: "Surgery & Medicine",
    shortName: "Surgery",
    civilization: "Ancient India",
    era: "600 BCE",
    description:
      "Sushruta described over 300 surgical procedures and 120 instruments in his Samhita, performing rhinoplasty, cataract removal, and complex wound care millennia before the Western world.",
    impact:
      "Modern plastic surgery traces its lineage directly to Sushruta's techniques. His classification of surgical tools remained the most comprehensive until the 19th century.",
  },
  {
    id: "india-chess",
    name: "Chess (Chaturanga)",
    shortName: "Chess",
    civilization: "Ancient India",
    era: "6th Century CE",
    description:
      "Originally called Chaturanga — 'four divisions of the military' — the game modeled infantry, cavalry, elephants, and chariots, making it the first abstract strategy game to simulate warfare.",
    impact:
      "Chess spread from India to Persia, then the Arab world, then medieval Europe, shaping mathematics, military strategy, and human cognition across 1,500 years.",
  },
  {
    id: "india-yoga",
    name: "Yoga",
    shortName: "Yoga",
    civilization: "Ancient India",
    era: "3000 BCE",
    description:
      "Depicted on seals from the Indus Valley Civilization, yoga unified physical postures, breath control, and meditation into a complete system for human development documented in the Vedas.",
    impact:
      "Practiced by over 300 million people worldwide today, yoga remains one of humanity's oldest living traditions for physical and mental health.",
  },
  {
    id: "india-cotton",
    name: "Cotton Textiles",
    shortName: "Cotton",
    civilization: "Ancient India",
    era: "3000 BCE",
    description:
      "The Indus Valley Civilization was the first to cultivate cotton and spin it into fabric, creating a textile industry of extraordinary sophistication at a time when most of the world wore animal skins.",
    impact:
      "India's cotton trade drove global commerce for millennia, eventually triggering the Industrial Revolution when Britain mechanized its production.",
  },
  {
    id: "india-atoms",
    name: "Atomic Theory",
    shortName: "Atoms",
    civilization: "Ancient India",
    era: "6th Century BCE",
    description:
      "The philosopher Kanada proposed that all matter is composed of indivisible particles called 'parmanu' — centuries before the Greek Democritus made similar observations in the Western world.",
    impact:
      "The idea that reality is built from invisible fundamental units became the foundation of modern chemistry, physics, and quantum mechanics.",
  },

  // ── Ancient Egypt ─────────────────────────────────────────────────────────
  {
    id: "egypt-hieroglyphics",
    name: "Hieroglyphic Writing",
    shortName: "Hieroglyphics",
    civilization: "Ancient Egypt",
    era: "3200 BCE",
    description:
      "One of humanity's earliest writing systems, hieroglyphics combined logographic, alphabetic, and syllabic elements across more than 700 pictorial symbols, enabling the recording of history, law, and religion.",
    impact:
      "Its decipherment via the Rosetta Stone in 1822 unlocked 3,000 years of recorded Egyptian history and inspired the field of modern linguistics.",
    featured: true,
  },
  {
    id: "egypt-papyrus",
    name: "Papyrus",
    shortName: "Papyrus",
    civilization: "Ancient Egypt",
    era: "3000 BCE",
    description:
      "Made from the pith of the papyrus plant, this lightweight writing material replaced heavy clay tablets, enabling knowledge to travel across the ancient world at previously impossible scale.",
    impact:
      "Papyrus enabled the spread of Egyptian medicine, astronomy, and law across the Mediterranean and directly inspired the development of modern paper.",
  },
  {
    id: "egypt-calendar",
    name: "365-Day Solar Calendar",
    shortName: "Calendar",
    civilization: "Ancient Egypt",
    era: "4000 BCE",
    description:
      "Developed to predict the annual flooding of the Nile, the Egyptian calendar divided the year into 12 months of 30 days plus five festival days — a system of extraordinary astronomical precision.",
    impact:
      "The Egyptian calendar is the direct ancestor of the modern Gregorian calendar used by every nation on Earth today.",
  },
  {
    id: "egypt-mummification",
    name: "Mummification",
    shortName: "Mummification",
    civilization: "Ancient Egypt",
    era: "2600 BCE",
    description:
      "A 70-day process involving organ extraction, natron salt desiccation, and linen wrapping that preserved the human body for millennia — driven by the belief that bodily preservation enabled eternal life.",
    impact:
      "Egyptian mummies have provided modern medicine with unparalleled insight into ancient disease, diet, and anatomy. The process also advanced early chemistry.",
  },
  {
    id: "egypt-irrigation",
    name: "Irrigation & Agriculture",
    shortName: "Irrigation",
    civilization: "Ancient Egypt",
    era: "3100 BCE",
    description:
      "Egypt's engineers built basin irrigation systems that controlled the Nile flood, channeling water across vast desert farmland and supporting one of the ancient world's densest populations.",
    impact:
      "Controlled irrigation turned barren desert into farmland and is the direct ancestor of every agricultural water management system used today.",
  },
  {
    id: "egypt-toothpaste",
    name: "Toothpaste & Dentistry",
    shortName: "Dentistry",
    civilization: "Ancient Egypt",
    era: "5000 BCE",
    description:
      "Egyptians created the world's first toothpaste from ground ox hooves, ashes, and pumice, and Egyptian medical papyri contain the oldest known descriptions of dental treatments and tooth extraction.",
    impact:
      "Egyptian dental knowledge, preserved in the Ebers Papyrus, formed the foundation of dental medicine practiced in the ancient world for two thousand years.",
  },

  // ── Ancient Greece ────────────────────────────────────────────────────────
  {
    id: "greece-democracy",
    name: "Democracy",
    shortName: "Democracy",
    civilization: "Ancient Greece",
    era: "507 BCE",
    description:
      "Cleisthenes of Athens introduced the world's first democratic system, granting male citizens the power to vote directly on laws and governance — replacing aristocratic rule with collective self-determination.",
    impact:
      "Democracy is the political system of over half the world's nations. The United States Constitution, French Republic, and most modern governments trace their foundations to this single Athenian experiment.",
    featured: true,
  },
  {
    id: "greece-socratic",
    name: "The Socratic Method",
    shortName: "Socratic Method",
    civilization: "Ancient Greece",
    era: "470 BCE",
    description:
      "Socrates developed a method of inquiry through systematic questioning that exposed contradictions in accepted beliefs, replacing dogma with reasoned dialogue as humanity's tool for understanding truth.",
    impact:
      "The Socratic Method is the foundation of Western philosophy, scientific peer review, legal cross-examination, and every university seminar held today.",
  },
  {
    id: "greece-pythagorean",
    name: "Pythagorean Theorem",
    shortName: "Pythagoras",
    civilization: "Ancient Greece",
    era: "570 BCE",
    description:
      "Pythagoras and his school proved that in a right triangle, the square of the hypotenuse equals the sum of the squares of the other sides — a relationship with infinite mathematical and practical applications.",
    impact:
      "Used in every field from architecture to GPS satellite positioning, the theorem remains one of the most applied mathematical relationships in human history.",
  },
  {
    id: "greece-antikythera",
    name: "Antikythera Mechanism",
    shortName: "Antikythera",
    civilization: "Ancient Greece",
    era: "100 BCE",
    description:
      "A hand-cranked bronze device recovered from a 2,000-year-old shipwreck that could predict astronomical positions, solar and lunar eclipses, and the timing of the Olympic Games with astonishing accuracy.",
    impact:
      "The most sophisticated mechanical device known from antiquity, it demonstrates that ancient Greeks possessed engineering capabilities not matched again until the 14th-century European astronomical clock.",
  },
  {
    id: "greece-theatre",
    name: "Theatre & Drama",
    shortName: "Theatre",
    civilization: "Ancient Greece",
    era: "534 BCE",
    description:
      "At festivals honoring Dionysus, Athens formalized theatre as a public art form — establishing tragedy and comedy, the three-act structure, professional actors, and purpose-built amphitheatres of acoustic perfection.",
    impact:
      "Every film, play, television series, and opera in the world descends from Greek theatrical conventions established 2,500 years ago.",
  },
  {
    id: "greece-olympics",
    name: "Olympic Games",
    shortName: "Olympics",
    civilization: "Ancient Greece",
    era: "776 BCE",
    description:
      "Held every four years at Olympia in honor of Zeus, the Games brought competing city-states to peaceful contest, establishing the concept of sport as a universal language transcending political conflict.",
    impact:
      "The modern Olympic Games, revived in 1896, now unite over 200 nations in the world's largest peacetime gathering — a direct continuation of this Greek tradition.",
  },

  // ── Ancient Rome ──────────────────────────────────────────────────────────
  {
    id: "rome-concrete",
    name: "Roman Concrete",
    shortName: "Concrete",
    civilization: "Ancient Rome",
    era: "300 BCE",
    description:
      "Made with volcanic pozzolanic ash, seawater, and lime, Roman concrete was self-strengthening — it actually grew harder over centuries as the minerals crystallized, producing structures that have survived 2,000 years of sea and storm.",
    impact:
      "Modern engineers are studying Roman concrete to solve the global problem of infrastructure decay. The Pantheon's dome, cast in 125 CE, remains the world's largest unreinforced concrete dome.",
    featured: true,
  },
  {
    id: "rome-roads",
    name: "The Road Network",
    shortName: "Roads",
    civilization: "Ancient Rome",
    era: "312 BCE",
    description:
      "Over 400,000 km of precisely engineered roads — straight, layered with gravel and stone, crowned for drainage — connected every corner of an empire spanning three continents.",
    impact:
      "Most major European highways still follow Roman road alignments. The engineering principles of the Via Appia directly influenced modern motorway construction.",
  },
  {
    id: "rome-aqueducts",
    name: "Aqueduct System",
    shortName: "Aqueducts",
    civilization: "Ancient Rome",
    era: "312 BCE",
    description:
      "Eleven major aqueducts delivered over one million cubic meters of fresh water daily to Rome — sustaining a city of one million people, feeding 1,000 public fountains and 900 baths through precise gravitational engineering.",
    impact:
      "The Romans pioneered pressurized pipe systems, inverted siphons, and long-distance water transport — the direct ancestors of every municipal water system on Earth.",
  },
  {
    id: "rome-law",
    name: "Roman Law",
    shortName: "Law",
    civilization: "Ancient Rome",
    era: "450 BCE",
    description:
      "From the Twelve Tables to Justinian's Corpus Juris Civilis, Rome codified concepts still foundational to modern legal systems: innocent until proven guilty, legal representation, written contracts, and the right to face your accuser.",
    impact:
      "The legal systems of continental Europe, Latin America, and international law are built directly on Roman legal foundations that have not been substantially replaced in 2,000 years.",
  },
  {
    id: "rome-arch",
    name: "Arch, Vault & Dome",
    shortName: "The Arch",
    civilization: "Ancient Rome",
    era: "200 BCE",
    description:
      "Romans perfected the semicircular arch, barrel vault, and hemispherical dome — distributing structural loads in ways that allowed buildings of previously impossible scale and span to stand without internal columns.",
    impact:
      "Every domed capitol building, vaulted cathedral, and arched bridge in the world uses engineering principles the Romans developed and perfected.",
  },
  {
    id: "rome-calendar",
    name: "Julian Calendar",
    shortName: "Calendar",
    civilization: "Ancient Rome",
    era: "46 BCE",
    description:
      "Julius Caesar, advised by Egyptian astronomers, reformed Rome's chaotic lunar calendar into a 365.25-day solar calendar, adding a leap year every four years and fixing the drift that had displaced months from their seasons.",
    impact:
      "The Julian Calendar was used by the entire Western world for 1,600 years. Its successor, the Gregorian Calendar of 1582, differs from it by only 11 minutes per year.",
  },
];

export const featuredInnovations = innovations.filter((i) => i.featured);

export const innovationsByCivilization = (civ: string) =>
  innovations.filter((i) => i.civilization === civ);

export const civilizationMeta: Record<
  string,
  { accent: string; border: string; badge: string; number: string; tagline: string }
> = {
  "Ancient India": {
    accent: "text-amber-400",
    border: "border-amber-700/40",
    badge: "bg-amber-950/50 text-amber-400/80 border-amber-700/30",
    number: "text-amber-900/20",
    tagline: "Workshop of the Ancient Mind",
  },
  "Ancient Egypt": {
    accent: "text-yellow-400",
    border: "border-yellow-700/40",
    badge: "bg-yellow-950/50 text-yellow-400/80 border-yellow-700/30",
    number: "text-yellow-900/20",
    tagline: "Gifts of the Nile",
  },
  "Ancient Greece": {
    accent: "text-sky-400",
    border: "border-sky-700/40",
    badge: "bg-sky-950/50 text-sky-400/80 border-sky-700/30",
    number: "text-sky-900/20",
    tagline: "The Agora of Ideas",
  },
  "Ancient Rome": {
    accent: "text-red-400",
    border: "border-red-700/40",
    badge: "bg-red-950/50 text-red-400/80 border-red-700/30",
    number: "text-red-900/20",
    tagline: "Monuments of Empire",
  },
};
