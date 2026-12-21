export interface ShowreelClip {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly category: string;
  readonly duration: string;
  readonly year: string;
  readonly src: string;
  readonly poster: string;
}

export interface WorkItem {
  readonly plate: string;
  readonly title: string;
  readonly category: string;
  readonly year: string;
  readonly medium: "photography" | "film";
  readonly action: "View" | "Play";
  readonly image: string;
  readonly alt: string;
  readonly span: "wide" | "tall" | "standard";
  readonly showreelClipId?: string;
}

export const siteProfile = {
  name: "Muhammad Sumayerh",
  role: "Photographer & Filmmaker",
  availability: "Selected Commissions · 2025",
  heroHeadlineLine1: "Stories, held in",
  heroHeadlineAccent: "natural light.",
  heroIntro:
    "Editorial photography and short films shaped by quiet observation, honest color, and the unhurried rhythm between frames.",
  heroFigureCaption: "Plate 01 — On Set, Natural Window Light · 2025",
  quote:
    "The moments between the moments are often the ones that stay.",
  aboutHeading: "A little more than a picture.",
  aboutParagraphs: [
    "Every photograph and film begins with patience — waiting for the light to settle, for the room to exhale, and for an unguarded gesture to carry the weight of a story.",
    "Working across editorial stills, visual campaigns, and short atmospheric films, each commission is approached with the discipline of print photography and the pacing of cinema.",
  ],
  disciplines: [
    { label: "01", title: "Editorial Photography", note: "Portraiture, fashion, and print monographs" },
    { label: "02", title: "Commercial & Brand Film", note: "Short-form narrative and campaign direction" },
    { label: "03", title: "Creative Direction", note: "Visual identity, casting, and location scouting" },
    { label: "04", title: "Color & Finishing", note: "Film emulation, grading, and archival delivery" },
  ],
  contactHeading: "Have a story in mind?",
  contactIntro:
    "Available for editorial commissions, brand films, and creative collaborations worldwide.",
} as const;

export const media = {
  heroImage:
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=90",
  heroImageAlt: "Photographer framing a natural-light composition on location",

  showreelClips: [
    {
      id: "reel-main",
      index: "01",
      title: "Atmosphere & Motion",
      category: "Director’s Reel",
      duration: "01:12",
      year: "2025",
      src: "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2000&q=90",
    },
    {
      id: "reel-bts",
      index: "02",
      title: "Between Takes",
      category: "Behind the Scenes",
      duration: "00:48",
      year: "2025",
      src: "https://videos.pexels.com/video-files/5992517/5992517-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=90",
    },
    {
      id: "reel-study",
      index: "03",
      title: "Light Study",
      category: "Short Film",
      duration: "00:54",
      year: "2024",
      src: "https://videos.pexels.com/video-files/6706926/6706926-hd_1920_1080_25fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=90",
    },
  ] satisfies readonly ShowreelClip[],

  portrait:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=90",
  portraitAlt: "Natural light studio portrait",

  selectedWork: [
    {
      plate: "01",
      title: "The frame before the story",
      category: "On Set",
      year: "2025",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=90",
      alt: "Photographer composing a shot with a camera",
      span: "wide",
    },
    {
      plate: "02",
      title: "Chromatic editorial",
      category: "Fashion",
      year: "2025",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1500&q=90",
      alt: "Editorial fashion portrait in bright sculptural light",
      span: "tall",
    },
    {
      plate: "03",
      title: "Between takes",
      category: "Behind the Scenes",
      year: "2025",
      medium: "film",
      action: "Play",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=90",
      alt: "A camera ready for a cinematography shoot",
      span: "standard",
      showreelClipId: "reel-bts",
    },
    {
      plate: "04",
      title: "Editorial in motion",
      category: "Editorial",
      year: "2024",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=90",
      alt: "Fashion editorial photographed outdoors",
      span: "standard",
    },
    {
      plate: "05",
      title: "Where the water goes",
      category: "Short Film",
      year: "2025",
      medium: "film",
      action: "Play",
      image:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=90",
      alt: "Ocean waves catching the last light of day",
      span: "wide",
      showreelClipId: "reel-main",
    },
  ] satisfies readonly WorkItem[],
} as const;
