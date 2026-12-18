export type CanakkaleCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const CANAKKALE_CAPTIONS: CanakkaleCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 3.1,
    text: "1915 Çanakkale Bridge, Türkiye.",
    accentWord: "1915 Çanakkale",
  },
  {
    startSec: 3.4,
    endSec: 6.3,
    text: "The distance between the two main towers",
    accentWord: "two main towers",
  },
  {
    startSec: 6.3,
    endSec: 8.85,
    text: "is an incredible 2,023 metres.",
    accentWord: "2,023 metres",
  },
  {
    startSec: 8.9,
    endSec: 13.9,
    text: "For context, the Millau Viaduct is 2,460 metres long in total,",
    accentWord: "2,460 metres",
  },
  {
    startSec: 13.95,
    endSec: 19.85,
    text: "while 1915 Çanakkale has a total crossing of 4,608 metres with approach viaducts.",
    accentWord: "4,608 metres",
  },
  {
    startSec: 19.88,
    endSec: 22.5,
    text: "But here's what makes this bridge different.",
  },
  {
    startSec: 22.52,
    endSec: 24.48,
    text: "It's a suspension bridge.",
    accentWord: "suspension bridge",
  },
  {
    startSec: 24.52,
    endSec: 29.8,
    text: "Unlike Millau, which uses diagonal cables connected directly to its deck,",
    accentWord: "diagonal cables",
  },
  {
    startSec: 29.85,
    endSec: 33.8,
    text: "this bridge uses enormous main cables passing over its towers.",
    accentWord: "main cables",
  },
  {
    startSec: 33.85,
    endSec: 38.95,
    text: "Smaller vertical cables hang from the main cables to support the road deck.",
    accentWord: "vertical cables",
  },
  {
    startSec: 39.1,
    endSec: 43.85,
    text: "Before the bridge opened, people crossing the Dardanelles Strait relied on ferries.",
    accentWord: "ferries",
  },
  {
    startSec: 43.9,
    endSec: 49.15,
    text: "Now a direct road links the European and Asian sides of Türkiye,",
    accentWord: "European and Asian",
  },
  {
    startSec: 49.2,
    endSec: 53.9,
    text: "reducing the crossing time to around six minutes.",
    accentWord: "six minutes",
  },
  {
    startSec: 54.05,
    endSec: 56.0,
    text: "And its name has a special meaning.",
  },
  {
    startSec: 56.02,
    endSec: 59.05,
    text: "1915 commemorates the Çanakkale campaign in World War I.",
    accentWord: "1915",
  },
  {
    startSec: 59.1,
    endSec: 63.8,
    text: "Its red and white towers represent the colours of the Turkish flag.",
    accentWord: "red and white",
  },
];

export const CANAKKALE_SCENES = {
  intro: { from: 0, duration: 102 },
  mainSpan: { from: 88, duration: 186 },
  lengthComparison: { from: 260, duration: 344 },
  suspensionAnatomy: { from: 590, duration: 590 },
  dardanellesCrossing: { from: 1166, duration: 462 },
  tributeFinale: { from: 1614, duration: 336 },
} as const;
