import { Easing } from "remotion";

/**
 * Plain Logic 2D documentary visual tokens: rich colour palettes,
 * typography, and standard easing curves (zero 3D).
 */
export const STUDIO_THEME = {
  fontFamily:
    "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  monoFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  colors: {
    navyDeep: "#071121",
    navyMid: "#0f223d",
    slateCard: "rgba(10, 22, 42, 0.86)",
    skyBlue: "#38bdf8",
    electricCyan: "#22d3ee",
    amberGold: "#fbbf24",
    sunsetOrange: "#fb923c",
    crimsonAlert: "#f43f5e",
    emeraldValley: "#10b981",
    textLight: "#f8fafc",
    textMuted: "#cbd5e1",
  },
} as const;

export const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT_CUBIC = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_CAMERA_GLIDE = Easing.bezier(0.33, 0, 0.2, 1);
