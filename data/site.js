// Central content for the site. Edit here — every page reads from this file.
// Fields marked TODO are placeholders waiting on details from the artist.

export const site = {
  name: "Lanre",
  fullName: "Olanrewaju Oladapo",
  role: "Nigerian contemporary sculptor",
  tagline: "Contemporary African sculpture.",
  description:
    "Olanrewaju Oladapo (Lanre) is a Nigerian contemporary sculptor who uses cultural and biblical figures as metaphors for identity, transformation, ambition and becoming.",
  url: "https://lanre-arts.vercel.app", // TODO: replace with the final domain
  email: "", // TODO: add a studio email to enable the email links
  location: "Nigeria",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/_lanre____/" },
    { label: "Threads", href: "https://www.threads.net/@_lanre____" },
  ],
};

export const themes = ["identity", "transformation", "ambition", "becoming"];

export const works = [
  {
    slug: "becoming-before-being",
    title: "Becoming Before Being",
    subtitle: "Esther",
    year: "2026",
    materials: ["Fiberglass", "Acrylic patina", "Wooden pedestal"],
    dimensions: "50cm (H) × 28cm (W) × 20cm (D)",
    edition: "Unique",
    cover: "/media/esther-studio.jpg",
    statement: [
      "Before Esther became visible, she became ready.",
      "We often mistake preparation for delay, but they are not the same.",
      "Becoming Before Being reflects on the quiet transformation that happens before purpose becomes visible.",
    ],
    scripture: { text: "Esther wasn’t delayed — she was developed.", ref: "Esther 4:14" },
    video: { src: "/media/esther-turn.mp4", poster: "/media/esther-turn-poster.jpg" },
    gallery: [
      { src: "/media/esther-studio.jpg", alt: "Becoming Before Being (Esther) on a draped pedestal in the studio", w: 1080, h: 1440 },
      { src: "/media/esther-profile.jpg", alt: "Profile of Esther, eyes closed, beaded necklace", w: 720, h: 960 },
      { src: "/media/esther-clay.jpg", alt: "Esther in clay, mid-process in the studio", w: 1080, h: 1440, caption: "In clay, before casting" },
      { src: "/media/esther-card.jpg", alt: "Exhibition card for Becoming Before Being (Esther)", w: 1080, h: 1440 },
    ],
  },
  {
    slug: "the-elder",
    title: "The Elder", // TODO: confirm title
    subtitle: "Bust",
    year: "", // TODO
    materials: [], // TODO
    dimensions: "", // TODO
    edition: "",
    cover: "/media/elder-bust.jpg",
    statement: [
      "A bust of a beaded elder — composure, inheritance and the weight of memory, worked from clay by hand.",
    ],
    video: { src: "/media/elder-process.mp4", poster: "/media/elder-process-poster.jpg", sound: true },
    gallery: [
      { src: "/media/elder-bust.jpg", alt: "Bust of an elder with beads and headwrap on a pedestal", w: 1080, h: 1440 },
      { src: "/media/process-40.jpg", alt: "The finished head of the elder in the studio", w: 720, h: 1080, caption: "Studio, nearing completion" },
      { src: "/media/process-6.jpg", alt: "Sculpting the clay shoulders of the bust", w: 720, h: 1080 },
      { src: "/media/process-58.jpg", alt: "Refining the face of the clay bust", w: 720, h: 1080 },
    ],
  },
];

export const journal = [
  {
    slug: "esther-was-developed",
    title: "Esther wasn’t delayed — she was developed",
    kicker: "Reflection",
    date: "2026",
    cover: "/media/esther-quote.jpg",
    excerpt: "On preparation, delay, and the hidden years behind Becoming Before Being.",
    body: [
      "Esther 4:14 is often read as a moment of arrival. The work begins earlier — in the season nobody sees.",
      "Before Esther became visible, she became ready. We often mistake preparation for delay, but they are not the same.",
      "Becoming Before Being sits in that tension: a figure with eyes closed, chin raised, adorned but not yet announced.",
    ],
    images: [
      { src: "/media/study-portrait.jpg", alt: "Black and white portrait study, woman with a flower in her hair", w: 1080, h: 1350 },
      { src: "/media/study-mirror.jpg", alt: "Black and white study of a woman looking into a mirror", w: 1080, h: 1440 },
    ],
    work: "becoming-before-being",
  },
  {
    slug: "in-the-studio",
    title: "In the studio: shaping the elder",
    kicker: "Process",
    date: "2026",
    cover: "/media/process-14.jpg",
    excerpt: "A sneak peek into Olanrewaju’s work — from wet clay to finished bust.",
    body: [
      "Every piece begins in clay. Shoulders are blocked in by hand, the headwrap built coil by coil, the face found slowly with tools and thumbs.",
    ],
    video: { src: "/media/elder-process.mp4", poster: "/media/elder-process-poster.jpg" },
    images: [
      { src: "/media/process-24.jpg", alt: "Working on the clay bust at the stand", w: 720, h: 1080 },
      { src: "/media/process-58.jpg", alt: "Close work on the clay face", w: 720, h: 1080 },
    ],
    work: "the-elder",
  },
  {
    slug: "becoming-before-being",
    title: "Becoming Before Being (Esther), 2026",
    kicker: "New work",
    date: "2026",
    cover: "/media/esther-card.jpg",
    excerpt: "Fiberglass, acrylic patina, wooden pedestal. Unique.",
    body: [
      "Becoming Before Being reflects on the quiet transformation that happens before purpose becomes visible.",
    ],
    images: [
      { src: "/media/esther-studio.jpg", alt: "Becoming Before Being (Esther)", w: 1080, h: 1440 },
      { src: "/media/esther-clay.jpg", alt: "Esther in clay", w: 1080, h: 1440 },
    ],
    work: "becoming-before-being",
  },
];

// Media used in the home-page collage, arranged in columns (left → right).
export const collage = [
  [
    { src: "/media/process-40.jpg", w: 720, h: 1080 },
    { src: "/media/study-portrait.jpg", w: 1080, h: 1350 },
    { src: "/media/process-6.jpg", w: 720, h: 1080 },
  ],
  [
    { src: "/media/esther-clay.jpg", w: 1080, h: 1440, offset: true },
    { src: "/media/elder-bust.jpg", w: 1080, h: 1440, href: "/works/the-elder", label: "The Elder" },
    { src: "/media/process-24.jpg", w: 720, h: 1080 },
  ],
  [
    { src: "/media/esther-studio.jpg", w: 1080, h: 1440, href: "/works/becoming-before-being", label: "Becoming Before Being (Esther), 2026", priority: true },
    { video: "/media/process-loop.mp4", poster: "/media/process-14.jpg", w: 540, h: 810 },
    { src: "/media/esther-quote.jpg", w: 1080, h: 1440 },
  ],
  [
    { src: "/media/process-14.jpg", w: 720, h: 1080, offset: true },
    { video: "/media/esther-turn.mp4", poster: "/media/esther-turn-poster.jpg", w: 720, h: 960, href: "/works/becoming-before-being", label: "Esther, detail" },
    { src: "/media/study-mirror.jpg", w: 1080, h: 1440 },
  ],
  [
    { src: "/media/esther-profile.jpg", w: 720, h: 960 },
    { src: "/media/process-58.jpg", w: 720, h: 1080 },
    { src: "/media/esther-card.jpg", w: 1080, h: 1440 },
  ],
];

export function getWork(slug) {
  return works.find((w) => w.slug === slug);
}

export function getPost(slug) {
  return journal.find((p) => p.slug === slug);
}

export function workLabel(w) {
  return `${w.title}${w.subtitle ? ` (${w.subtitle})` : ""}${w.year ? `, ${w.year}` : ""}`;
}
