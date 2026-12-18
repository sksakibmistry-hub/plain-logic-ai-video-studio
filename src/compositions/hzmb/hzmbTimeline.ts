export type HzmbCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const HZMB_CAPTIONS: HzmbCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 2.75,
    text: "Hong Kong–Zhuhai–Macao Bridge, China.",
    accentWord: "Hong Kong–Zhuhai–Macao",
  },
  {
    startSec: 3.05,
    endSec: 6.55,
    text: "This isn't just a bridge. It's an enormous transport system",
    accentWord: "transport system",
  },
  {
    startSec: 6.6,
    endSec: 11.1,
    text: "combining bridges, artificial islands and an underwater tunnel.",
    accentWord: "underwater tunnel",
  },
  {
    startSec: 11.15,
    endSec: 14.95,
    text: "It connects Hong Kong and Macao with Zhuhai in mainland China.",
    accentWord: "Zhuhai",
  },
  {
    startSec: 15.0,
    endSec: 19.25,
    text: "The entire crossing stretches approximately 55,000 metres.",
    accentWord: "55,000 metres",
  },
  {
    startSec: 19.35,
    endSec: 23.0,
    text: "But here's the crazy part: a section of the route goes underwater!",
    accentWord: "underwater",
  },
  {
    startSec: 23.1,
    endSec: 26.55,
    text: "Engineers built an immersed tunnel beneath the shipping channel,",
    accentWord: "immersed tunnel",
  },
  {
    startSec: 26.6,
    endSec: 30.8,
    text: "allowing large ships to pass above without being blocked by a bridge.",
    accentWord: "large ships",
  },
  {
    startSec: 31.05,
    endSec: 36.4,
    text: "The tunnel reaches approximately 46 metres below sea level at its deepest point.",
    accentWord: "46 metres",
  },
  {
    startSec: 36.55,
    endSec: 40.5,
    text: "It's an impressive example of combining completely different structures",
    accentWord: "different structures",
  },
  {
    startSec: 40.55,
    endSec: 44.3,
    text: "to solve one enormous transportation problem.",
    accentWord: "transportation problem",
  },
];

export const HZMB_SCENES = {
  intro: { from: 0, duration: 98 },
  system: { from: 84, duration: 256 },
  deltaMap: { from: 326, duration: 264 },
  underwaterTunnel: { from: 576, duration: 522 },
  finale: { from: 1084, duration: 281 },
} as const;
