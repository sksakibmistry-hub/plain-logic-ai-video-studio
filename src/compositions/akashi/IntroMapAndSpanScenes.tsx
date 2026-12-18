import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import {
  CenteredEditorialHeader,
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

const SAKURA_PETALS = [
  { x: 1380, y: 180, r: 9, spd: 2.2, drift: 1.4 },
  { x: 1520, y: 290, r: 7, spd: 1.9, drift: -1.1 },
  { x: 1210, y: 420, r: 10, spd: 2.5, drift: 1.8 },
  { x: 1640, y: 520, r: 8, spd: 2.1, drift: -1.3 },
  { x: 1050, y: 240, r: 8, spd: 2.4, drift: 1.2 },
  { x: 890, y: 380, r: 7, spd: 1.8, drift: 1.5 },
];

/**
 * Scene 1: Bright cobalt sky & sakura blossom framing (akashi-sakura.jpg)
 * with drifting 2D sakura petals and crisp intro lockup.
 */
export const AkashiIntroScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [10, 40], [0, 320], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -16, y: 8, zoom: 1.04 },
          { frame: duration, x: 14, y: -8, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.55} baseScale={1.08}>
          <Img
            src={staticFile("images/akashi-sakura.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "42% 52%",
              filter: "saturate(1.15) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg, rgba(7,17,33,0.82) 0%, rgba(7,17,33,0.45) 54%, rgba(7,17,33,0.22) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Drifting 2D Sakura Petals */}
        <ParallaxLayer depth={1.15}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            {SAKURA_PETALS.map((p, idx) => {
              const px = p.x - frame * p.spd * 2.1;
              const py = p.y + frame * 1.4 + Math.sin(frame * 0.12 + idx) * 16;
              const rot = frame * 3 * p.drift;
              return (
                <ellipse
                  key={idx}
                  cx={px}
                  cy={py}
                  rx={p.r}
                  ry={p.r * 0.55}
                  fill="#fbcfe8"
                  opacity="0.82"
                  transform={`rotate(${rot} ${px} ${py})`}
                />
              );
            })}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.05}>
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 290,
              width: 920,
              opacity: titleReveal,
              transform: `translateY(${(1 - titleReveal) * 24}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(244, 114, 182, 0.2)",
                border: "1.5px solid rgba(249, 168, 212, 0.6)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#fbcfe8",
                marginBottom: 20,
              }}
            >
              Akashi Strait • Japan
            </div>
            <h1
              style={{
                fontSize: 92,
                fontWeight: 900,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                textShadow: "0 14px 40px rgba(2, 6, 23, 0.72)",
              }}
            >
              {title}
            </h1>
            <div
              style={{
                width: lineW,
                height: 5,
                borderRadius: 3,
                marginTop: 24,
                background: "linear-gradient(90deg, #f472b6 0%, #38bdf8 100%)",
              }}
            />
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: Colourful 2D Map of Akashi Strait connecting Kobe (Honshu) to Awaji Island.
 */
export const KobeAwajiMapScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bridgeDraw = interpolate(frame, [24, 96], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pinPop = spring({
    frame: frame - 85,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const pulse = 1 + Math.sin(frame * 0.22) * 0.14;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 12, y: 12, zoom: 1.0 },
          { frame: duration, x: -16, y: -12, zoom: 1.09 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak2" />
            <rect width="1920" height="1080" fill="url(#ak2-sea-strait)" />
            <rect width="1920" height="1080" fill="url(#ak2-grid)" />
            <text
              x="1280"
              y="625"
              fill="#7dd3fc"
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.24em"
              opacity="0.55"
            >
              AKASHI STRAIT
            </text>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.85} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak2l" />

            {/* HONSHU MAINLAND (North / Top-Left & Top-Right) */}
            <g filter="url(#ak2l-shadow)">
              <path
                d="M -60 -60 L 1980 -60 L 1980 340 Q 1580 365, 1340 420 Q 1110 475, 920 470 Q 670 465, 420 410 Q 180 365, -60 400 Z"
                fill="url(#ak2l-hill-warm)"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>

            {/* AWAJI ISLAND (South-Center) */}
            <g filter="url(#ak2l-shadow)">
              <path
                d="M 885 650 Q 995 620, 1085 685 Q 1115 785, 1020 925 Q 925 1025, 815 995 Q 725 950, 775 815 Q 815 700, 885 650 Z"
                fill="url(#ak2l-hill-mid)"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>

            {/* Glowing Bridge Connection across Akashi Strait (Honshu 960,468 -> Awaji 960,645) */}
            <line
              x1="960"
              y1="468"
              x2="960"
              y2={468 + (645 - 468) * bridgeDraw}
              stroke="#fbbf24"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.28"
            />
            <line
              x1="960"
              y1="468"
              x2="960"
              y2={468 + (645 - 468) * bridgeDraw}
              stroke="#ffffff"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {bridgeDraw > 0.5 && (
              <>
                <circle cx="960" cy="524" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
                <circle cx="960" cy="588" r="10" fill="#ef4444" stroke="#ffffff" strokeWidth="2.5" />
              </>
            )}

            {/* KOBE (Honshu) Pin */}
            <g>
              <circle cx="960" cy="445" r={22 * pulse} fill="#38bdf8" opacity="0.28" />
              <circle cx="960" cy="445" r="11" fill="#38bdf8" stroke="#ffffff" strokeWidth="3" />
              <rect x="650" y="340" width="275" height="68" rx="16" fill="rgba(7,17,33,0.92)" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="787" y="369" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                MAIN ISLAND OF HONSHU
              </text>
              <text x="787" y="397" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">
                KOBE
              </text>
            </g>

            {/* AWAJI ISLAND Pin */}
            <g opacity={pinPop}>
              <circle cx="960" cy="675" r={22 * pulse} fill="#fbbf24" opacity="0.28" />
              <circle cx="960" cy="675" r="11" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" />
              <rect x="1030" y="655" width="260" height="68" rx="16" fill="rgba(7,17,33,0.92)" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="1160" y="684" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                SETO INLAND SEA
              </text>
              <text x="1160" y="712" textAnchor="middle" fill="#ffffff" fontSize="26" fontWeight="900">
                AWAJI ISLAND
              </text>
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Geography"
            title="Connecting Kobe to Awaji Island"
            highlightText="Awaji Island"
            accentColor={STUDIO_THEME.colors.skyBlue}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 3: 1,991 m Central Span & 3,911 m Total Bridge Length elevation stage.
 */
export const SpanAndTotalLengthScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const towerGrow = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const centralRuler = interpolate(frame, [28, 120], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const totalPhase = interpolate(frame, [200, 310], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const centralCount = useAnimatedMetric(28, 120, 0, 1991);
  const totalCount = useAnimatedMetric(200, 310, 0, 3911);

  const leftTowerX = 560;
  const rightTowerX = 1360;
  const waterY = 770;
  const deckY = 635;
  const towerTopY = 260;
  const towerCurTopY = waterY - (waterY - towerTopY) * towerGrow;

  const mainCableY = (x: number): number => {
    if (x < leftTowerX) {
      const t = (x - 160) / (leftTowerX - 160);
      const u = 1 - t;
      return u * u * 640 + 2 * u * t * 505 + t * t * towerTopY;
    }
    if (x > rightTowerX) {
      const t = (x - rightTowerX) / (1760 - rightTowerX);
      const u = 1 - t;
      return u * u * towerTopY + 2 * u * t * 505 + t * t * 640;
    }
    const t = (x - leftTowerX) / (rightTowerX - leftTowerX);
    const u = 1 - t;
    return u * u * towerTopY + 2 * u * t * (deckY + 325) + t * t * towerTopY;
  };

  const renderPearlTower = (cx: number) => (
    <g filter="url(#ak3h-shadow)">
      <rect x={cx - 38} y={waterY - 16} width="76" height="32" rx="6" fill="#334155" />
      <rect x={cx - 22} y={towerCurTopY} width="14" height={Math.max(0, waterY - 12 - towerCurTopY)} rx="2" fill="url(#ak3h-steel-pylon)" />
      <rect x={cx + 8} y={towerCurTopY} width="14" height={Math.max(0, waterY - 12 - towerCurTopY)} rx="2" fill="url(#ak3h-steel-pylon)" />
      {/* X-bracing */}
      {towerGrow > 0.7 &&
        [0, 1, 2, 3].map((idx) => {
          const y0 = towerTopY + 35 + idx * 105;
          const y1 = y0 + 85;
          return (
            <g key={idx} opacity={towerGrow}>
              <line x1={cx - 12} y1={y0} x2={cx + 12} y2={y1} stroke="#cbd5e1" strokeWidth="5" />
              <line x1={cx + 12} y1={y0} x2={cx - 12} y2={y1} stroke="#cbd5e1" strokeWidth="5" />
            </g>
          );
        })}
      <circle cx={cx} cy={towerCurTopY} r="6" fill="#38bdf8" opacity={towerGrow} />
    </g>
  );

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 12, zoom: 1.08 },
          { frame: 185, x: 0, y: 0, zoom: 1.08 },
          { frame: duration, x: 0, y: 8, zoom: 0.96 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak3" />
            <rect width="1920" height="1080" fill="url(#ak3-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#ak3-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak3h" />

            <rect x="0" y={waterY} width="1920" height="310" fill="url(#ak3h-sea-strait)" />

            {/* Vertical suspenders */}
            {[240, 320, 400, 480, 620, 690, 760, 830, 900, 960, 1020, 1090, 1160, 1230, 1300, 1440, 1520, 1600, 1680].map(
              (x) => (
                <line
                  key={x}
                  x1={x}
                  y1={mainCableY(x)}
                  x2={x}
                  y2={deckY}
                  stroke="#bae6fd"
                  strokeWidth="2.5"
                  opacity={towerGrow * 0.85}
                />
              )
            )}

            {/* Main cable */}
            <path
              d={`M 160 640 Q 360 505 ${leftTowerX} ${towerTopY} Q 960 ${deckY + 325} ${rightTowerX} ${towerTopY} Q 1560 505 1760 640`}
              stroke="#f8fafc"
              strokeWidth="7"
              fill="none"
            />

            {/* Truss Deck */}
            <rect x="120" y={deckY - 12} width="1680" height="18" rx="4" fill="url(#ak3h-steel-deck)" />

            {renderPearlTower(leftTowerX)}
            {renderPearlTower(rightTowerX)}

            {/* 1,991 m Central Span Bar */}
            <g opacity={Math.min(1, centralRuler * 2)}>
              <line x1={leftTowerX} y1="230" x2={leftTowerX} y2="355" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="6 6" />
              <line x1={rightTowerX} y1="230" x2={rightTowerX} y2="355" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="6 6" />
              <line
                x1={leftTowerX}
                y1="315"
                x2={leftTowerX + (rightTowerX - leftTowerX) * centralRuler}
                y2="315"
                stroke="#fbbf24"
                strokeWidth="5"
                filter="url(#ak3h-glow)"
              />
              <rect x="795" y="275" width="330" height="78" rx="16" fill="rgba(7,17,33,0.94)" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="960" y="305" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                CENTRAL SPAN ALONE
              </text>
              <text x="960" y="340" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                {centralCount.toLocaleString("en-US")} m
              </text>
            </g>

            {/* 3,911 m Entire Bridge Length Bar */}
            {totalPhase > 0.02 && (
              <g opacity={totalPhase}>
                <line
                  x1="120"
                  y1="715"
                  x2={120 + 1680 * totalPhase}
                  y2="715"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  filter="url(#ak3h-glow)"
                />
                <circle cx="120" cy="715" r="7" fill="#38bdf8" />
                <circle cx={120 + 1680 * totalPhase} cy="715" r="7" fill="#38bdf8" />
                <rect x="770" y="675" width="380" height="78" rx="16" fill="rgba(7,17,33,0.95)" stroke="#38bdf8" strokeWidth="3" />
                <text x="960" y="705" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                  ENTIRE BRIDGE LENGTH
                </text>
                <text x="960" y="741" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                  {totalCount.toLocaleString("en-US")} m
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Record Dimensions"
            title={frame < 200 ? "1,991 m Central Span" : "3,911 m Total Bridge Length"}
            highlightText={frame < 200 ? "1,991 m" : "3,911 m"}
            accentColor={frame < 200 ? STUDIO_THEME.colors.amberGold : STUDIO_THEME.colors.skyBlue}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
