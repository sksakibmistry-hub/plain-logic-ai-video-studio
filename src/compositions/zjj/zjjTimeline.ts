export type ZjjCaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  accentWord?: string;
};

export const ZJJ_CAPTIONS: ZjjCaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 3.45,
    text: "Zhangjiajie Grand Canyon Glass Bridge, China.",
    accentWord: "Glass Bridge",
  },
  {
    startSec: 3.85,
    endSec: 9.0,
    text: "Imagine walking across a bridge roughly 300 metres above a canyon floor.",
    accentWord: "300 metres",
  },
  {
    startSec: 9.15,
    endSec: 13.7,
    text: "Now imagine being able to see the landscape directly beneath your feet.",
    accentWord: "beneath your feet",
  },
  {
    startSec: 13.85,
    endSec: 17.6,
    text: "Meet China's Zhangjiajie Grand Canyon Glass Bridge.",
    accentWord: "Zhangjiajie",
  },
  {
    startSec: 17.8,
    endSec: 24.3,
    text: "Visitors get dramatic views of the cliffs below through its transparent glass deck.",
    accentWord: "transparent glass",
  },
  {
    startSec: 24.35,
    endSec: 28.85,
    text: "But this isn't just a short viewing platform. The bridge stretches 430 metres across the canyon.",
    accentWord: "430 metres",
  },
  {
    startSec: 28.9,
    endSec: 32.3,
    text: "430 metres across the canyon.",
    accentWord: "430 metres",
  },
  {
    startSec: 32.35,
    endSec: 38.25,
    text: "It's a suspension bridge supported by cables and suspension structures.",
    accentWord: "suspension bridge",
  },
  {
    startSec: 38.3,
    endSec: 44.3,
    text: "Allowing visitors to experience the canyon from a completely different perspective.",
    accentWord: "different perspective",
  },
];

export const ZJJ_SCENES = {
  intro: { from: 0, duration: 112 },
  canyonDrop: { from: 98, duration: 318 },
  glassDeck: { from: 404, duration: 332 },
  span430: { from: 724, duration: 252 },
  suspension: { from: 964, duration: 192 },
  finale: { from: 1144, duration: 221 },
} as const;
