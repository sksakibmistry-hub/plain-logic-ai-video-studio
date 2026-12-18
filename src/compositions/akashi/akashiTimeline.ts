export type AkashiCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const AKASHI_CAPTIONS: AkashiCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 2.35,
    text: "Akashi Kaikyō Bridge, Japan.",
    accentWord: "Akashi Kaikyō",
  },
  {
    startSec: 2.4,
    endSec: 7.4,
    text: "This bridge connects Kobe on Japan's main island of Honshu with Awaji Island.",
    accentWord: "Honshu",
  },
  {
    startSec: 7.45,
    endSec: 12.85,
    text: "The distance between its two main towers is 1,991 metres.",
    accentWord: "1,991 metres",
  },
  {
    startSec: 12.95,
    endSec: 15.05,
    text: "That's the length of its central span alone!",
    accentWord: "central span",
  },
  {
    startSec: 15.1,
    endSec: 19.1,
    text: "The entire bridge stretches 3,911 metres.",
    accentWord: "3,911 metres",
  },
  {
    startSec: 19.15,
    endSec: 21.95,
    text: "But building a bridge across this strait wasn't easy.",
  },
  {
    startSec: 22.0,
    endSec: 25.95,
    text: "The region experiences earthquakes, powerful winds and severe weather.",
    accentWord: "earthquakes",
  },
  {
    startSec: 26.0,
    endSec: 31.45,
    text: "Engineers designed a flexible structure capable of handling these conditions.",
    accentWord: "flexible structure",
  },
  {
    startSec: 31.55,
    endSec: 36.7,
    text: "It's a suspension bridge, with enormous main cables and vertical hangers.",
    accentWord: "main cables",
  },
  {
    startSec: 36.75,
    endSec: 42.9,
    text: "When night falls, lights illuminate its massive structure.",
    accentWord: "lights illuminate",
  },
  {
    startSec: 42.95,
    endSec: 47.2,
    text: "A beautiful example of engineering and design working together.",
    accentWord: "engineering and design",
  },
];

export const AKASHI_SCENES = {
  intro: { from: 0, duration: 76 },
  japanMap: { from: 64, duration: 168 },
  spanAndLength: { from: 220, duration: 364 },
  flexibility: { from: 572, duration: 382 },
  suspension: { from: 942, duration: 170 },
  nightFinale: { from: 1100, duration: 350 },
} as const;
