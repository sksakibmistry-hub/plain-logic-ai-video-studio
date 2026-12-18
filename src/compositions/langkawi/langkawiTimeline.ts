export type LangkawiCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const LANGKAWI_CAPTIONS: LangkawiCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 2.35,
    text: "Langkawi Sky Bridge, Malaysia.",
    accentWord: "Langkawi Sky Bridge",
  },
  {
    startSec: 2.55,
    endSec: 8.2,
    text: "Unlike most bridges, it follows a dramatic curve across the mountains.",
    accentWord: "dramatic curve",
  },
  {
    startSec: 8.25,
    endSec: 14.3,
    text: "Designed for views of the rainforest, mountains and sea.",
    accentWord: "rainforest",
  },
  {
    startSec: 14.35,
    endSec: 15.8,
    text: "But how does it stay up?",
    accentWord: "stay up",
  },
  {
    startSec: 15.85,
    endSec: 19.65,
    text: "Instead of a long row of support piers beneath the walkway,",
    accentWord: "support piers",
  },
  {
    startSec: 19.7,
    endSec: 24.2,
    text: "it uses a large inclined pylon and a system of suspension cables.",
    accentWord: "inclined pylon",
  },
  {
    startSec: 24.25,
    endSec: 27.7,
    text: "Allowing the deck to extend across steep terrain.",
    accentWord: "steep terrain",
  },
  {
    startSec: 27.75,
    endSec: 29.65,
    text: "And there's another interesting feature.",
  },
  {
    startSec: 29.7,
    endSec: 35.85,
    text: "Transparent glass panels let visitors look down at the forest below.",
    accentWord: "glass panels",
  },
  {
    startSec: 35.9,
    endSec: 41.5,
    text: "A place to experience the landscape from above.",
    accentWord: "from above",
  },
];

export const LANGKAWI_SCENES = {
  introCurve: { from: 0, duration: 256 },
  panorama: { from: 242, duration: 198 },
  inclinedPylon: { from: 426, duration: 416 },
  glassPanels: { from: 828, duration: 258 },
  finale: { from: 1072, duration: 203 },
} as const;
