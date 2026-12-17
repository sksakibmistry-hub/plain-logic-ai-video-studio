export type MillauCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const MILLAU_V2_CAPTIONS: MillauCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 2.1,
    text: "Millau Viaduct, France.",
    accentWord: "Millau Viaduct",
  },
  {
    startSec: 2.2,
    endSec: 6.5,
    text: "The tallest point of this bridge reaches 343 metres.",
    accentWord: "343 metres",
  },
  {
    startSec: 6.65,
    endSec: 8.8,
    text: "That's taller than the Eiffel Tower!",
    accentWord: "Eiffel Tower",
  },
  {
    startSec: 8.85,
    endSec: 13.2,
    text: "Imagine you're driving from northern France towards the Mediterranean coast.",
    accentWord: "Mediterranean",
  },
  {
    startSec: 13.3,
    endSec: 19.65,
    text: "Before this bridge existed, you could get stuck driving through the Millau valley, especially during busy holiday periods.",
    accentWord: "Millau valley",
  },
  {
    startSec: 19.7,
    endSec: 22.6,
    text: "At times, crossing the valley could take hours.",
    accentWord: "hours",
  },
  {
    startSec: 22.65,
    endSec: 26.0,
    text: "To solve this problem, engineers built the Millau Viaduct.",
    accentWord: "Millau Viaduct",
  },
  {
    startSec: 26.05,
    endSec: 31.1,
    text: "The bridge stands on seven concrete piers, which support a continuous steel deck.",
    accentWord: "seven concrete piers",
  },
  {
    startSec: 31.15,
    endSec: 36.7,
    text: "Seven steel pylons rise above the deck, with diagonal cables connecting them to the bridge.",
    accentWord: "diagonal cables",
  },
  {
    startSec: 36.75,
    endSec: 39.9,
    text: "This design is called a cable-stayed bridge.",
    accentWord: "cable-stayed bridge",
  },
  {
    startSec: 40.0,
    endSec: 48.8,
    text: "The entire bridge is 2,460 metres long, and its tallest mast reaches 343 metres above its base.",
    accentWord: "2,460 metres",
  },
];

export const MILLAU_V2_SCENES = {
  intro: { from: 0, duration: 78 },
  scale: { from: 64, duration: 212 },
  mapAndValley: { from: 262, duration: 430 },
  reveal: { from: 678, duration: 116 },
  anatomy: { from: 780, duration: 338 },
  cableStayed: { from: 1104, duration: 114 },
  finale: { from: 1204, duration: 296 },
} as const;
