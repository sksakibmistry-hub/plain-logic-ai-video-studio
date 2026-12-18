export type ForthCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const FORTH_CAPTIONS: ForthCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 2.2,
    text: "Forth Bridge, Scotland.",
    accentWord: "Forth Bridge",
  },
  {
    startSec: 2.35,
    endSec: 7.95,
    text: "Incredible engineering doesn't always need to look futuristic.",
    accentWord: "engineering",
  },
  {
    startSec: 8.15,
    endSec: 15.1,
    text: "It crosses the Firth of Forth, carrying trains between Edinburgh and northern Scotland.",
    accentWord: "Firth of Forth",
  },
  {
    startSec: 15.35,
    endSec: 21.0,
    text: "It opened in 1890, making it 136 years old in 2026.",
    accentWord: "1890",
  },
  {
    startSec: 21.2,
    endSec: 23.9,
    text: "But what makes it special is its construction.",
    accentWord: "construction",
  },
  {
    startSec: 24.05,
    endSec: 30.0,
    text: "Unlike cable-stayed or suspension bridges, it's a cantilever truss bridge.",
    accentWord: "cantilever truss",
  },
  {
    startSec: 30.05,
    endSec: 35.9,
    text: "Massive steel structures extend outwards to carry the weight of passing trains.",
    accentWord: "passing trains",
  },
  {
    startSec: 36.0,
    endSec: 44.9,
    text: "Over 50,000 tonnes of steel and 6.5 million rivets were used to build it.",
    accentWord: "6.5 million rivets",
  },
  {
    startSec: 45.0,
    endSec: 52.6,
    text: "Stretching 2,467 metres, it became a landmark of modern civil engineering.",
    accentWord: "2,467 metres",
  },
  {
    startSec: 52.75,
    endSec: 57.65,
    text: "Today it remains an active railway crossing and a UNESCO World Heritage Site.",
    accentWord: "UNESCO World Heritage",
  },
  {
    startSec: 57.75,
    endSec: 61.2,
    text: "If you enjoyed this video, don't forget to like and subscribe!",
    accentWord: "like and subscribe",
  },
  {
    startSec: 61.25,
    endSec: 66.5,
    text: "Watch this video next to understand different types of bridges.",
    accentWord: "different types of bridges",
  },
];

export const FORTH_SCENES = {
  intro: { from: 0, duration: 252 },
  firthMapAndAge: { from: 238, duration: 410 },
  cantileverTruss: { from: 634, duration: 458 },
  scaleAndHeritage: { from: 1078, duration: 664 },
  youtubeOutro: { from: 1728, duration: 297 },
} as const;
