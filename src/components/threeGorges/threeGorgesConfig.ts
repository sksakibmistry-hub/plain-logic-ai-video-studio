export type ThreeGorgesSceneId =
  | "challenge"
  | "riverProblem"
  | "diversion"
  | "concreteDam"
  | "spillways"
  | "powerhouse"
  | "shipLocks"
  | "fillReservoir"
  | "finalReveal";

export type ThreeGorgesSceneConfig = {
  id: ThreeGorgesSceneId;
  title: string;
  startSec: number;
  endSec: number;
};

export const DEFAULT_THREE_GORGES_SCENES: ThreeGorgesSceneConfig[] = [
  { id: "challenge", title: "The Building Challenge", startSec: 0.0, endSec: 8.05 },
  { id: "riverProblem", title: "The River Problem", startSec: 8.05, endSec: 14.9 },
  { id: "diversion", title: "Diverting the River", startSec: 14.9, endSec: 25.95 },
  { id: "concreteDam", title: "Building the Concrete Dam", startSec: 25.95, endSec: 37.05 },
  { id: "spillways", title: "Spillways & Steel Gates", startSec: 37.05, endSec: 48.05 },
  { id: "powerhouse", title: "Electricity Generation", startSec: 48.05, endSec: 57.1 },
  { id: "shipLocks", title: "Five-Stage Ship Locks", startSec: 57.1, endSec: 65.05 },
  { id: "fillReservoir", title: "Filling the Reservoir", startSec: 65.05, endSec: 68.7 },
  { id: "finalReveal", title: "Three Gorges Dam", startSec: 68.7, endSec: 81.5 },
];

export type ThreeGorgesCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
};

export const THREE_GORGES_CAPTIONS: ThreeGorgesCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 7.9,
    text: "Build a massive dam across China's Yangtze River to control floods and generate power.",
    highlight: "Yangtze River",
  },
  {
    startSec: 8.2,
    endSec: 14.8,
    text: "One problem: how do you build a concrete wall while a whole river flows through the site?",
    highlight: "whole river flows",
  },
  {
    startSec: 15.0,
    endSec: 20.1,
    text: "First, build a diversion channel to guide the river around your work area.",
    highlight: "diversion channel",
  },
  {
    startSec: 20.2,
    endSec: 25.8,
    text: "Then install massive temporary cofferdams to keep the construction site dry.",
    highlight: "cofferdams",
  },
  {
    startSec: 26.0,
    endSec: 31.7,
    text: "Expose the riverbed, prepare the foundation, and pour enormous concrete blocks,",
    highlight: "concrete blocks",
  },
  {
    startSec: 31.7,
    endSec: 37.0,
    text: "gradually joining them into a wall stretching over 2.3 kilometres across the river.",
    highlight: "2.3 kilometres",
  },
  {
    startSec: 37.2,
    endSec: 40.7,
    text: "When the reservoir fills, where does the extra water go?",
    highlight: "extra water",
  },
  {
    startSec: 40.9,
    endSec: 47.9,
    text: "Massive spillways with steel gates open to release excess water safely.",
    highlight: "spillways",
  },
  {
    startSec: 48.2,
    endSec: 52.5,
    text: "Inside the dam, enormous turbines and generators are installed.",
    highlight: "turbines and generators",
  },
  {
    startSec: 52.7,
    endSec: 57.0,
    text: "Rushing water spins the turbines to produce electricity.",
    highlight: "produce electricity",
  },
  {
    startSec: 57.2,
    endSec: 65.0,
    text: "Giant five-stage ship locks lift and lower vessels past the dam.",
    highlight: "five-stage ship locks",
  },
  {
    startSec: 65.2,
    endSec: 68.6,
    text: "Finally, allow the reservoir to fill in stages.",
    highlight: "fill in stages",
  },
  {
    startSec: 68.8,
    endSec: 73.7,
    text: "Congratulations — you've built the Three Gorges Dam,",
    highlight: "Three Gorges Dam",
  },
  {
    startSec: 73.7,
    endSec: 80.6,
    text: "with 22,500 megawatts of installed generating capacity.",
    highlight: "22,500 megawatts",
  },
];

export type ActiveSceneState = {
  index: number;
  id: ThreeGorgesSceneId;
  title: string;
  /** 0..1 normalized progress within the current scene */
  t: number;
  /** Current absolute time in seconds */
  sec: number;
};

export const resolveActiveScene = (
  sec: number,
  scenes: ThreeGorgesSceneConfig[] = DEFAULT_THREE_GORGES_SCENES
): ActiveSceneState => {
  for (let i = 0; i < scenes.length; i++) {
    const s = scenes[i];
    if (sec < s.endSec || i === scenes.length - 1) {
      const span = Math.max(0.01, s.endSec - s.startSec);
      const t = Math.max(0, Math.min(1, (sec - s.startSec) / span));
      return {
        index: i,
        id: s.id,
        title: s.title,
        t,
        sec,
      };
    }
  }
  const last = scenes[scenes.length - 1];
  return {
    index: scenes.length - 1,
    id: last.id,
    title: last.title,
    t: 1,
    sec,
  };
};

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp01((x - edge0) / Math.max(1e-5, edge1 - edge0));
  return t * t * (3 - 2 * t);
};

export const lerp = (a: number, b: number, t: number): number =>
  a + (b - a) * clamp01(t);
