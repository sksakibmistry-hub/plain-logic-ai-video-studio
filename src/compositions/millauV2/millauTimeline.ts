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
    endSec: 4.45,
    text: "The tallest point of this bridge",
  },
  {
    startSec: 4.45,
    endSec: 6.55,
    text: "reaches 343 metres.",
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
    endSec: 11.15,
    text: "Imagine you're driving from northern France",
    accentWord: "northern France",
  },
  {
    startSec: 11.15,
    endSec: 13.25,
    text: "towards the Mediterranean coast.",
    accentWord: "Mediterranean coast",
  },
  {
    startSec: 13.3,
    endSec: 16.95,
    text: "Before this bridge existed, you could get stuck",
    accentWord: "get stuck",
  },
  {
    startSec: 16.95,
    endSec: 19.65,
    text: "driving through the Millau valley on busy holidays.",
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
    endSec: 28.65,
    text: "The bridge stands on seven concrete piers,",
    accentWord: "seven concrete piers",
  },
  {
    startSec: 28.65,
    endSec: 31.1,
    text: "which support a continuous steel deck.",
    accentWord: "steel deck",
  },
  {
    startSec: 31.15,
    endSec: 34.05,
    text: "Seven steel pylons rise above the deck,",
    accentWord: "Seven steel pylons",
  },
  {
    startSec: 34.05,
    endSec: 36.7,
    text: "with diagonal cables connecting them to the bridge.",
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
    endSec: 43.75,
    text: "The entire bridge is 2,460 metres long,",
    accentWord: "2,460 metres",
  },
  {
    startSec: 43.75,
    endSec: 48.8,
    text: "and its tallest mast reaches 343 metres above its base.",
    accentWord: "343 metres",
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
