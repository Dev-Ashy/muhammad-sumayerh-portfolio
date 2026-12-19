export interface BackgroundVideoItem {
  readonly id: string;
  readonly section: string;
  readonly title: string;
  readonly src: string;
  readonly poster: string;
}

export interface ShowreelClip {
  readonly id: string;
  readonly title: string;
  readonly duration: string;
  readonly year: string;
  readonly src: string;
  readonly poster: string;
}

export interface WorkItem {
  readonly title: string;
  readonly category: string;
  readonly medium: "photography" | "film";
  readonly action: "View" | "Play";
  readonly image: string;
  readonly alt: string;
  readonly layout:
    | "work-card--feature"
    | "work-card--portrait"
    | "work-card--small"
    | "work-card--wide";
  readonly showreelClipId?: string;
}

export const siteProfile = {
  monogram: "MS",
  name: "Muhammad Sumayerh",
  role: "Photographer & Filmmaker",
  location: "Independent Visual Direction",
  heroHeadlineLine1: "Stories,",
  heroHeadlineLine2: "held in",
  heroHeadlineAccent: "light.",
  heroIntro:
    "Editorial photography and cinematic moving images — shaped by natural atmosphere, stillness, and the quiet space between frames.",
  quote:
    "The moments between the moments are often the ones that stay.",
  aboutHeadingLine1: "A little more",
  aboutHeadingLine2: "than a picture",
  aboutParagraphs: [
    "Every photograph and film begins with patience — waiting for the light to soften, for the room to exhale, and for an unguarded gesture to carry the weight of a whole story.",
    "Working across editorial stills, visual campaigns, and short atmospheric films, each frame is crafted to feel tactile, unhurried, and quietly unforgettable.",
  ],
  contactHeadingLine1: "Have a story",
  contactHeadingLine2: "in",
  contactHeadingAccent: "mind?",
  contactIntro:
    "Available for editorial commissions, brand films, creative direction, and visual collaborations.",
} as const;

export const media = {
  // Scroll-synchronized continuous looping background videos (one per atmospheric chapter).
  // Swap these URLs with your sister's MP4 files anytime (e.g. "/videos/scene-1.mp4").
  backgroundVideos: [
    {
      id: "scene-hero",
      section: "top",
      title: "Golden Atmosphere",
      src: "https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=88",
    },
    {
      id: "scene-work",
      section: "work",
      title: "Liquid Motion",
      src: "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=2400&q=88",
    },
    {
      id: "scene-quote",
      section: "quote",
      title: "Soft Drift",
      src: "https://videos.pexels.com/video-files/3343679/3343679-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2400&q=88",
    },
    {
      id: "scene-motion",
      section: "showreel",
      title: "Afterlight",
      src: "https://videos.pexels.com/video-files/4494789/4494789-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2400&q=88",
    },
  ] satisfies readonly BackgroundVideoItem[],

  // Multi-clip showreel selector — replace with final film reels anytime.
  showreelClips: [
    {
      id: "reel-main",
      title: "Atmosphere & Motion",
      duration: "01:12",
      year: "2025",
      src: "https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=88",
    },
    {
      id: "reel-bts",
      title: "Between Takes",
      duration: "00:48",
      year: "2025",
      src: "https://videos.pexels.com/video-files/5992517/5992517-hd_1920_1080_30fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=88",
    },
    {
      id: "reel-study",
      title: "Light Study",
      duration: "00:54",
      year: "2024",
      src: "https://videos.pexels.com/video-files/6706926/6706926-hd_1920_1080_25fps.mp4",
      poster:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=88",
    },
  ] satisfies readonly ShowreelClip[],

  portrait:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=88",

  selectedWork: [
    {
      title: "The frame before the story",
      category: "On set · 2025",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1500&q=88",
      alt: "Photographer composing a shot with a camera",
      layout: "work-card--feature",
    },
    {
      title: "Chromatic editorial",
      category: "Fashion · 2025",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=88",
      alt: "Editorial fashion portrait in bright sculptural light",
      layout: "work-card--portrait",
    },
    {
      title: "Between takes",
      category: "Behind the scenes · 2025",
      medium: "film",
      action: "Play",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=88",
      alt: "A camera ready for a cinematography shoot",
      layout: "work-card--small",
      showreelClipId: "reel-bts",
    },
    {
      title: "Editorial in motion",
      category: "Editorial · 2024",
      medium: "photography",
      action: "View",
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=88",
      alt: "Fashion editorial photographed outdoors",
      layout: "work-card--small",
    },
    {
      title: "Where the water goes",
      category: "Film · 2025",
      medium: "film",
      action: "Play",
      image:
        "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1500&q=88",
      alt: "Ocean waves catching the last light of day",
      layout: "work-card--wide",
      showreelClipId: "reel-main",
    },
  ] satisfies readonly WorkItem[],
} as const;
