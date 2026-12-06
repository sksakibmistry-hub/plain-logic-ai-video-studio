import { getStaticFiles } from "remotion";

export type MediaType = "image" | "video" | "solid";
export type MediaFit = "cover" | "contain";
export type MotionPreset =
  | "none"
  | "zoomIn"
  | "zoomOut"
  | "panLeft"
  | "panRight"
  | "kenBurns";
export type TransitionType = "none" | "fade" | "crossfade" | "slideUp";
export type TextPlacement = "bottomLeft" | "center" | "topLeft";
export type OverlayTheme = "dark" | "light";

export type MediaLayerConfig = {
  type: MediaType;
  /** Relative path inside `public/`, e.g. `images/photo.png` or `videos/clip.mp4`. */
  src?: string;
  backgroundColor?: string;
  fit?: MediaFit;
  scale?: number;
  positionX?: number;
  positionY?: number;
  offsetX?: number;
  offsetY?: number;
  motion?: MotionPreset;
  startFromSeconds?: number;
  videoVolume?: number;
};

export type SceneVoiceoverConfig = {
  src: string;
  volume?: number;
  delaySeconds?: number;
};

export type StudioScene = {
  id: string;
  durationInSeconds: number;
  media: MediaLayerConfig;
  kicker?: string;
  title?: string;
  subtitle?: string;
  animatedText?: string[] | string;
  textPlacement?: TextPlacement;
  theme?: OverlayTheme;
  transition?: TransitionType;
  transitionDurationSeconds?: number;
  voiceover?: SceneVoiceoverConfig;
};

export type BackgroundMusicConfig = {
  src: string;
  volume?: number;
  loop?: boolean;
  fadeInSeconds?: number;
  fadeOutSeconds?: number;
};

export type VoiceoverTrackConfig = {
  src: string;
  volume?: number;
  startAtSeconds?: number;
};

export type MediaStudioProps = {
  scenes: StudioScene[];
  backgroundMusic?: BackgroundMusicConfig;
  voiceover?: VoiceoverTrackConfig;
  defaultBackgroundColor?: string;
};

export type ComputedSceneTiming = {
  scene: StudioScene;
  startFrame: number;
  durationInFrames: number;
  transitionFrames: number;
};

const ALLOWED_EXTENSIONS: Record<"image" | "video" | "audio", string[]> = {
  image: [".png", ".jpg", ".jpeg", ".webp"],
  video: [".mp4", ".webm"],
  audio: [".mp3", ".wav", ".m4a", ".aac", ".ogg"],
};

/**
 * Validates that a local media path is a safe relative path inside `public/`
 * with an allowed extension for its media kind. Rejects remote URLs and traversal.
 */
export const validateLocalMediaPath = (
  rawPath: unknown,
  kind: "image" | "video" | "audio",
  fieldLabel: string
): string => {
  if (typeof rawPath !== "string") {
    throw new Error(`${fieldLabel} must be a non-empty string path.`);
  }
  const trimmed = rawPath.trim();
  if (!trimmed) {
    throw new Error(`${fieldLabel} cannot be empty.`);
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) || trimmed.startsWith("//")) {
    throw new Error(
      `${fieldLabel} ("${trimmed}") uses an external or URI scheme. Place the file inside public/ and pass a relative path such as "images/example.png".`
    );
  }
  if (trimmed.includes("\\") || /[\0\r\n]/.test(trimmed)) {
    throw new Error(`${fieldLabel} ("${trimmed}") contains invalid characters.`);
  }
  if (trimmed.startsWith("/")) {
    throw new Error(
      `${fieldLabel} ("${trimmed}") must not start with "/". Use a path relative to public/, e.g. "images/example.png".`
    );
  }
  if (trimmed.startsWith("public/")) {
    throw new Error(
      `${fieldLabel} ("${trimmed}") must not include the "public/" prefix.`
    );
  }
  const segments = trimmed.split("/");
  if (segments.some((s) => !s || s === "." || s === "..")) {
    throw new Error(
      `${fieldLabel} ("${trimmed}") contains invalid path segments.`
    );
  }

  const lower = trimmed.toLowerCase();
  const allowed = ALLOWED_EXTENSIONS[kind];
  if (!allowed.some((ext) => lower.endsWith(ext))) {
    throw new Error(
      `${fieldLabel} ("${trimmed}") has an unsupported ${kind} extension. Allowed: ${allowed.join(", ")}.`
    );
  }

  return trimmed;
};

/**
 * Verifies against Remotion's bundled `getStaticFiles()` manifest when available.
 */
export const assertStaticFileExists = (
  cleanPath: string,
  fieldLabel: string
): void => {
  const files = getStaticFiles();
  if (files.length === 0) {
    return;
  }
  const exists = files.some((file) => file.name === cleanPath);
  if (!exists) {
    throw new Error(
      `${fieldLabel}: File "public/${cleanPath}" was not found. Make sure the file is saved inside public/ and committed before rendering.`
    );
  }
};

export const clampVolume = (
  value: unknown,
  fallback: number,
  fieldLabel: string
): number => {
  if (value === undefined || value === null) {
    return fallback;
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${fieldLabel} must be a finite number.`);
  }
  if (value < 0 || value > 1) {
    throw new Error(`${fieldLabel} must be between 0 and 1 (got ${value}).`);
  }
  return value;
};

const assertFiniteRange = (
  value: unknown,
  min: number,
  max: number,
  fallback: number,
  fieldLabel: string
): number => {
  if (value === undefined || value === null) {
    return fallback;
  }
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${fieldLabel} must be a finite number.`);
  }
  if (value < min || value > max) {
    throw new Error(
      `${fieldLabel} must be between ${min} and ${max} (got ${value}).`
    );
  }
  return value;
};

/**
 * Validates all MediaStudio props and returns computed frame timings for each scene.
 */
export const validateAndComputeTimeline = (
  props: MediaStudioProps,
  fps: number,
  verifyStaticFiles = true
): { timings: ComputedSceneTiming[]; totalDurationInFrames: number } => {
  if (!Array.isArray(props.scenes) || props.scenes.length === 0) {
    throw new Error("MediaStudio requires at least one scene in `scenes`.");
  }

  if (props.backgroundMusic) {
    const cleanMusic = validateLocalMediaPath(
      props.backgroundMusic.src,
      "audio",
      "backgroundMusic.src"
    );
    if (verifyStaticFiles) {
      assertStaticFileExists(cleanMusic, "backgroundMusic.src");
    }
    clampVolume(
      props.backgroundMusic.volume,
      0.22,
      "backgroundMusic.volume"
    );
    assertFiniteRange(
      props.backgroundMusic.fadeInSeconds,
      0,
      30,
      1,
      "backgroundMusic.fadeInSeconds"
    );
    assertFiniteRange(
      props.backgroundMusic.fadeOutSeconds,
      0,
      30,
      1.5,
      "backgroundMusic.fadeOutSeconds"
    );
  }

  if (props.voiceover) {
    const cleanVo = validateLocalMediaPath(
      props.voiceover.src,
      "audio",
      "voiceover.src"
    );
    if (verifyStaticFiles) {
      assertStaticFileExists(cleanVo, "voiceover.src");
    }
    clampVolume(props.voiceover.volume, 0.95, "voiceover.volume");
    assertFiniteRange(
      props.voiceover.startAtSeconds,
      0,
      3600,
      0,
      "voiceover.startAtSeconds"
    );
  }

  const timings: ComputedSceneTiming[] = [];
  let cursorFrame = 0;

  props.scenes.forEach((scene, index) => {
    const labelPrefix = `scenes[${index}]`;
    if (!scene || typeof scene !== "object") {
      throw new Error(`${labelPrefix} must be an object.`);
    }
    if (typeof scene.id !== "string" || !scene.id.trim()) {
      throw new Error(`${labelPrefix}.id must be a non-empty string.`);
    }
    if (
      typeof scene.durationInSeconds !== "number" ||
      !Number.isFinite(scene.durationInSeconds) ||
      scene.durationInSeconds <= 0
    ) {
      throw new Error(
        `${labelPrefix}.durationInSeconds must be a positive number.`
      );
    }

    const durationInFrames = Math.max(
      1,
      Math.round(scene.durationInSeconds * fps)
    );

    if (!scene.media || typeof scene.media !== "object") {
      throw new Error(`${labelPrefix}.media is required.`);
    }
    if (
      scene.media.type !== "image" &&
      scene.media.type !== "video" &&
      scene.media.type !== "solid"
    ) {
      throw new Error(
        `${labelPrefix}.media.type must be "image", "video", or "solid".`
      );
    }

    if (scene.media.type === "image" || scene.media.type === "video") {
      const cleanSrc = validateLocalMediaPath(
        scene.media.src,
        scene.media.type,
        `${labelPrefix}.media.src`
      );
      if (verifyStaticFiles) {
        assertStaticFileExists(cleanSrc, `${labelPrefix}.media.src`);
      }
    }

    assertFiniteRange(
      scene.media.scale,
      0.1,
      5,
      1,
      `${labelPrefix}.media.scale`
    );
    assertFiniteRange(
      scene.media.positionX,
      0,
      100,
      50,
      `${labelPrefix}.media.positionX`
    );
    assertFiniteRange(
      scene.media.positionY,
      0,
      100,
      50,
      `${labelPrefix}.media.positionY`
    );
    assertFiniteRange(
      scene.media.offsetX,
      -1920,
      1920,
      0,
      `${labelPrefix}.media.offsetX`
    );
    assertFiniteRange(
      scene.media.offsetY,
      -1080,
      1080,
      0,
      `${labelPrefix}.media.offsetY`
    );
    assertFiniteRange(
      scene.media.startFromSeconds,
      0,
      3600,
      0,
      `${labelPrefix}.media.startFromSeconds`
    );
    clampVolume(
      scene.media.videoVolume,
      0,
      `${labelPrefix}.media.videoVolume`
    );

    if (scene.voiceover) {
      const cleanSceneVo = validateLocalMediaPath(
        scene.voiceover.src,
        "audio",
        `${labelPrefix}.voiceover.src`
      );
      if (verifyStaticFiles) {
        assertStaticFileExists(cleanSceneVo, `${labelPrefix}.voiceover.src`);
      }
      clampVolume(
        scene.voiceover.volume,
        0.95,
        `${labelPrefix}.voiceover.volume`
      );
      assertFiniteRange(
        scene.voiceover.delaySeconds,
        0,
        scene.durationInSeconds,
        0,
        `${labelPrefix}.voiceover.delaySeconds`
      );
    }

    const transition = scene.transition ?? (index === 0 ? "fade" : "crossfade");
    const defaultTransSec = transition === "none" ? 0 : 0.5;
    const transSec = assertFiniteRange(
      scene.transitionDurationSeconds,
      0,
      Math.max(0, scene.durationInSeconds / 2),
      defaultTransSec,
      `${labelPrefix}.transitionDurationSeconds`
    );
    const transitionFrames =
      transition === "none" ? 0 : Math.round(transSec * fps);

    const overlapFrames =
      index > 0 && (transition === "crossfade" || transition === "slideUp")
        ? Math.min(transitionFrames, Math.floor(durationInFrames / 2))
        : 0;

    const startFrame = Math.max(0, cursorFrame - overlapFrames);
    timings.push({
      scene,
      startFrame,
      durationInFrames,
      transitionFrames,
    });
    cursorFrame = startFrame + durationInFrames;
  });

  return {
    timings,
    totalDurationInFrames: Math.max(1, cursorFrame),
  };
};
