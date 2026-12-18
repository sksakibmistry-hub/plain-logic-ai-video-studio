import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import {
  CenteredEditorialHeader,
  SvgCalloutPin,
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

const PIER_X = [240, 480, 720, 960, 1200, 1440, 1680];
const PIER_BASE_Y = [650, 745, 815, 845, 810, 735, 640];
const DECK_Y = 470;
const PYLON_TOP_Y = [275, 255, 235, 215, 235, 255, 275];

/**
 * Scene 4: Full-bleed aerial reveal (millau-v2-aerial-valley.jpg) with clean centered header.
 */
export const ViaductRevealScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const headerReveal = interpolate(frame, [10, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const horizonSweep = interpolate(frame, [16, 75], [0, 1920], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell
      durationInFrames={duration}
      entrance="iris"
      fadeInFrames={22}
      fadeOutFrames={14}
    >
      <CameraStage
        keyframes={[
          { frame: 0, x: 25, y: 12, zoom: 1.04 },
          { frame: duration, x: -20, y: -12, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.75} baseScale={1.08}>
          <Img
            src={staticFile("images/millau-v2-aerial-valley.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              filter: "saturate(1.14) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.48) 0%, rgba(7,17,33,0.12) 45%, rgba(7,17,33,0.75) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <line
              x1="0"
              y1="440"
              x2={horizonSweep}
              y2="590"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeDasharray="10 8"
              opacity="0.7"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="The Solution"
            title="Engineers Built the Millau Viaduct"
            highlightText="Millau Viaduct"
            accentColor={STUDIO_THEME.colors.skyBlue}
            opacity={headerReveal}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Colourful layered 2D Tarn Valley anatomy construction
 * featuring authentic split-Y concrete piers, continuous steel deck,
 * 7 steel pylons, diagonal stay cables, and animated vehicles.
 */
export const StructuralAnatomyScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  const piersProgress = interpolate(frame, [8, 92], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const deckProgress = interpolate(frame, [82, 152], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pylonsProgress = interpolate(frame, [156, 235], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cablesProgress = interpolate(frame, [215, 310], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cloudDrift = interpolate(frame, [0, duration], [-60, 70]);
  const carTravel = interpolate(frame, [130, duration], [80, 1840], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phaseMeta =
    frame < 84
      ? { step: "Layer 01 / 04", title: "7 Concrete Piers", hl: "7 Concrete Piers" }
      : frame < 156
        ? { step: "Layer 02 / 04", title: "Continuous Steel Deck", hl: "Steel Deck" }
        : frame < 222
          ? { step: "Layer 03 / 04", title: "7 Steel Pylons", hl: "7 Steel Pylons" }
          : { step: "Layer 04 / 04", title: "Diagonal Stay Cables", hl: "Diagonal Stay Cables" };

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 35, y: 20, zoom: 1.03 },
          { frame: 150, x: 0, y: 0, zoom: 1.0 },
          { frame: duration, x: -30, y: -18, zoom: 1.07 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5" />
            <rect width="1920" height="1080" fill="url(#s5-sky-day)" />
            <circle cx="1550" cy="180" r="120" fill="#fef08a" opacity="0.28" />
            <g transform={`translate(${cloudDrift}, 0)`} opacity="0.35">
              <ellipse cx="420" cy="210" rx="180" ry="38" fill="#ffffff" />
              <ellipse cx="510" cy="195" rx="130" ry="30" fill="#ffffff" />
              <ellipse cx="1280" cy="260" rx="220" ry="42" fill="#ffffff" />
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5f" />
            <path
              d="M -60 560 L 340 480 L 720 545 L 1140 465 L 1540 530 L 1980 455 L 1980 1080 L -60 1080 Z"
              fill="url(#s5f-hill-far)"
              opacity="0.82"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.75} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5m" />
            <path
              d="M -60 540 Q 460 800, 960 855 Q 1460 800, 1980 530 L 1980 1080 L -60 1080 Z"
              fill="url(#s5m-hill-warm)"
            />
            <path
              d="M -60 660 Q 460 870, 960 890 Q 1460 870, 1980 650 L 1980 1080 L -60 1080 Z"
              fill="url(#s5m-hill-mid)"
            />
            <path
              d="M 850 845 Q 980 875, 920 960 Q 860 1025, 1080 1080 L 1220 1080 Q 1030 1015, 1070 950 Q 1120 875, 1005 840 Z"
              fill="url(#s5m-river)"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5h" />

            <g filter="url(#s5h-shadow)">
              {PIER_X.map((x, idx) => {
                const delay = idx * 0.08;
                const localP = interpolate(
                  piersProgress,
                  [delay, Math.min(1, delay + 0.45)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const baseY = PIER_BASE_Y[idx];
                const topY = baseY - (baseY - DECK_Y) * localP;
                const splitPointY = topY + (baseY - topY) * 0.28;
                return (
                  <g key={`pier-${x}`}>
                    {/* Lower concrete shaft */}
                    <polygon
                      points={`${x - 20},${baseY} ${x},${baseY} ${x},${splitPointY} ${x - 14},${splitPointY}`}
                      fill="url(#s5h-concrete-light)"
                    />
                    <polygon
                      points={`${x},${baseY} ${x + 20},${baseY} ${x + 14},${splitPointY} ${x},${splitPointY}`}
                      fill="url(#s5h-concrete-shadow)"
                    />
                    {/* Split-Y upper concrete forks */}
                    <polygon
                      points={`${x - 14},${splitPointY} ${x - 3},${splitPointY} ${x - 14},${topY} ${x - 23},${topY}`}
                      fill="url(#s5h-concrete-light)"
                    />
                    <polygon
                      points={`${x + 3},${splitPointY} ${x + 14},${splitPointY} ${x + 23},${topY} ${x + 14},${topY}`}
                      fill="url(#s5h-concrete-shadow)"
                    />
                    <circle cx={x} cy={baseY + 26} r="17" fill="#071121" stroke="#38bdf8" strokeWidth="2" opacity={localP} />
                    <text
                      x={x}
                      y={baseY + 32}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="14"
                      fontWeight="800"
                      opacity={localP}
                    >
                      P{idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>

            <g filter="url(#s5h-shadow)">
              <rect
                x="70"
                y={DECK_Y - 14}
                width={1780 * deckProgress}
                height="18"
                rx="4"
                fill="url(#s5h-steel-deck)"
              />
              <rect
                x="70"
                y={DECK_Y - 14}
                width={1780 * deckProgress}
                height="3.5"
                fill="#f8fafc"
                opacity="0.9"
              />
            </g>

            {deckProgress > 0.8 && (
              <g>
                <rect x={carTravel} y={DECK_Y - 22} width="26" height="8" rx="3" fill="#fbbf24" />
                <rect x={1920 - carTravel} y={DECK_Y - 22} width="22" height="8" rx="3" fill="#38bdf8" />
              </g>
            )}

            {PIER_X.map((x, idx) => {
              const pylonTop = PYLON_TOP_Y[idx];
              return [-95, -72, -50, -30, -14, 14, 30, 50, 72, 95].map((dx, cIdx) => {
                const targetX = x + dx;
                const startY = pylonTop + 16 + Math.abs(cIdx - 4.5) * 11;
                const len = Math.hypot(targetX - x, DECK_Y - 14 - startY);
                const offset = interpolate(cablesProgress, [0, 1], [len, 0]);
                return (
                  <line
                    key={`c-${idx}-${dx}`}
                    x1={x}
                    y1={startY}
                    x2={targetX}
                    y2={DECK_Y - 14}
                    stroke="#e0f2fe"
                    strokeWidth="2.4"
                    strokeDasharray={len}
                    strokeDashoffset={offset}
                  />
                );
              });
            })}

            {PIER_X.map((x, idx) => {
              const topY =
                DECK_Y - 14 - (DECK_Y - 14 - PYLON_TOP_Y[idx]) * pylonsProgress;
              return (
                <g key={`pylon-${x}`} opacity={pylonsProgress}>
                  <polygon
                    points={`${x - 11},${DECK_Y - 14} ${x},${DECK_Y - 14} ${x},${topY} ${x - 3},${topY}`}
                    fill="url(#s5h-steel-pylon)"
                  />
                  <polygon
                    points={`${x},${DECK_Y - 14} ${x + 11},${DECK_Y - 14} ${x + 3},${topY} ${x},${topY}`}
                    fill="#64748b"
                  />
                  <circle cx={x} cy={topY} r="4" fill="#38bdf8" />
                </g>
              );
            })}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker={phaseMeta.step}
            title={phaseMeta.title}
            highlightText={phaseMeta.hl}
            accentColor={STUDIO_THEME.colors.amberGold}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 6: Close-up 2D engineering diagram showing cable-stayed tension & compression forces.
 */
export const CableStayedForceScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const dashFlow = -(frame * 4.5);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 12, zoom: 1.0 },
          { frame: duration, x: 0, y: -14, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s6" />
            <rect width="1920" height="1080" fill="url(#s6-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#s6-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s6h" />

            <path d="M 0 885 Q 960 855, 1920 885 L 1920 1080 L 0 1080 Z" fill="#06281e" />

            <g filter="url(#s6h-shadow)">
              {/* Lower shaft + split-Y upper concrete pier */}
              <polygon points="905,890 960,890 960,670 918,670" fill="url(#s6h-concrete-light)" />
              <polygon points="960,890 1015,890 1002,670 960,670" fill="url(#s6h-concrete-shadow)" />
              <polygon points="918,670 948,670 924,575 896,575" fill="url(#s6h-concrete-light)" />
              <polygon points="972,670 1002,670 1024,575 996,575" fill="url(#s6h-concrete-shadow)" />

              <rect x="180" y="550" width="1560" height="28" rx="6" fill="url(#s6h-steel-deck)" />

              <polygon points="932,550 960,550 960,180 950,180" fill="url(#s6h-steel-pylon)" />
              <polygon points="960,550 988,550 970,180 960,180" fill="#64748b" />
            </g>

            {[-540, -450, -360, -270, -180, -90, 90, 180, 270, 360, 450, 540].map(
              (dx, i) => {
                const startY = 210 + Math.abs(i - 5.5) * 24;
                const endX = 960 + dx;
                return (
                  <g key={dx}>
                    <line
                      x1="960"
                      y1={startY}
                      x2={endX}
                      y2="550"
                      stroke="#bae6fd"
                      strokeWidth="4"
                    />
                    <line
                      x1={endX}
                      y1="550"
                      x2="960"
                      y2={startY}
                      stroke="#22d3ee"
                      strokeWidth="4"
                      strokeDasharray="16 26"
                      strokeDashoffset={dashFlow}
                      filter="url(#s6h-glow)"
                    />
                  </g>
                );
              }
            )}

            <line
              x1="960"
              y1="250"
              x2="960"
              y2="865"
              stroke="#fbbf24"
              strokeWidth="6"
              strokeDasharray="18 22"
              strokeDashoffset={dashFlow}
              filter="url(#s6h-glow)"
            />

            <SvgCalloutPin
              startFrame={10}
              targetX={670}
              targetY={420}
              elbowX={570}
              elbowY={315}
              boxX={255}
              boxY={288}
              boxWidth={305}
              label="TENSION CABLES"
              sublabel="Carry roadway load up to pylon"
              accent="#22d3ee"
            />
            <SvgCalloutPin
              startFrame={24}
              targetX={960}
              targetY={330}
              elbowX={1135}
              elbowY={260}
              boxX={1145}
              boxY={234}
              boxWidth={320}
              label="COMPRESSION PYLON"
              sublabel="Transfers weight into concrete pier"
              accent="#fbbf24"
            />
            <SvgCalloutPin
              startFrame={38}
              targetX={960}
              targetY={740}
              elbowX={1135}
              elbowY={700}
              boxX={1145}
              boxY={674}
              boxWidth={305}
              label="CONCRETE PIER"
              sublabel="Anchored deep into valley floor"
              accent="#38bdf8"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Engineering Principle"
            title="Cable-Stayed Bridge"
            highlightText="Cable-Stayed"
            accentColor={STUDIO_THEME.colors.electricCyan}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 7: Panoramic aerial finale (millau-v2-panoramic.jpg) with inline
 * arc & mast measurement badges integrated directly onto the bridge.
 */
export const PanoramicFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const spanDraw = interpolate(frame, [16, 120], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heightReveal = interpolate(frame, [105, 165], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const outroReveal = interpolate(frame, [205, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lengthNum = useAnimatedMetric(16, 120, 0, 2460);
  const mastNum = useAnimatedMetric(105, 165, 0, 343);

  const arcLen = 1820;
  const arcOffset = interpolate(spanDraw, [0, 1], [arcLen, 0]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -24, y: 12, zoom: 1.1 },
          { frame: duration, x: 16, y: -10, zoom: 1.02 },
        ]}
      >
        <ParallaxLayer depth={0.7} baseScale={1.06}>
          <Img
            src={staticFile("images/millau-v2-panoramic.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              filter: "saturate(1.16) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.45) 0%, rgba(7,17,33,0.12) 45%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s7" />
            <path
              d="M 40 612 Q 720 465, 1745 148"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              strokeDashoffset={arcOffset}
              filter="url(#s7-glow)"
            />

            <g opacity={Math.min(1, spanDraw * 2)}>
              <rect
                x="835"
                y="290"
                width="310"
                height="78"
                rx="16"
                fill="rgba(7, 17, 33, 0.9)"
                stroke="#38bdf8"
                strokeWidth="2.5"
              />
              <text
                x="990"
                y="319"
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="14"
                fontWeight="800"
                letterSpacing="0.16em"
              >
                TOTAL LENGTH
              </text>
              <text
                x="990"
                y="355"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="32"
                fontWeight="900"
              >
                {lengthNum.toLocaleString("en-US")} m
              </text>
            </g>

            <g opacity={heightReveal}>
              <line
                x1="418"
                y1="262"
                x2="418"
                y2="920"
                stroke="#fbbf24"
                strokeWidth="4.5"
                strokeDasharray="10 8"
                filter="url(#s7-glow)"
              />
              <circle cx="418" cy="262" r="7" fill="#fbbf24" />
              <circle cx="418" cy="920" r="7" fill="#fbbf24" />

              <rect
                x="452"
                y="620"
                width="260"
                height="78"
                rx="16"
                fill="rgba(7, 17, 33, 0.92)"
                stroke="#fbbf24"
                strokeWidth="2.5"
              />
              <text
                x="582"
                y="649"
                textAnchor="middle"
                fill="#fde68a"
                fontSize="14"
                fontWeight="800"
                letterSpacing="0.16em"
              >
                TALLEST MAST
              </text>
              <text
                x="582"
                y="685"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="32"
                fontWeight="900"
              >
                {mastNum} m
              </text>
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Plain Logic"
            title="2,460 Metres Long • 343 Metres Tall"
            highlightText="2,460 Metres"
            accentColor={STUDIO_THEME.colors.amberGold}
            opacity={outroReveal}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
