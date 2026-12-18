import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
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

/**
 * Scene 3: Colourful 2D Pearl River Delta map connecting Hong Kong, Macao, and Zhuhai
 * across a 55,000-metre sea crossing.
 */
export const PearlRiverDeltaMapScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const routeP = interpolate(frame, [16, 135], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const countPop = spring({
    frame: frame - 122,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const meters = useAnimatedMetric(122, 215, 0, 55000);
  const pulse = 1 + Math.sin(frame * 0.2) * 0.14;

  const mainLen = 960;
  const branchLen = 280;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 16, y: 12, zoom: 1.0 },
          { frame: 140, x: 0, y: 0, zoom: 1.04 },
          { frame: duration, x: -18, y: -10, zoom: 1.09 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="hz3" />
            <rect width="1920" height="1080" fill="url(#hz3-sea-strait)" />
            <rect width="1920" height="1080" fill="url(#hz3-grid)" />
            <text
              x="960"
              y="805"
              textAnchor="middle"
              fill="#7dd3fc"
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.28em"
              opacity="0.55"
            >
              PEARL RIVER ESTUARY
            </text>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.85} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="hz3l" />

            {/* Mainland China / Zhuhai coast (West) */}
            <g filter="url(#hz3l-shadow)">
              <path
                d="M -60 -60 L 640 -60 Q 600 180, 520 350 Q 480 480, 460 585 Q 410 660, 320 675 L 320 795 Q 240 905, -60 980 Z"
                fill="url(#hz3l-hill-warm)"
                stroke="#86efac"
                strokeWidth="3"
              />
              {/* Macao Peninsula */}
              <path
                d="M 335 660 Q 425 650, 455 725 Q 430 805, 345 790 Z"
                fill="#15803d"
                stroke="#86efac"
                strokeWidth="2.5"
              />
            </g>

            {/* Hong Kong / Lantau Island (East) */}
            <g filter="url(#hz3l-shadow)">
              <path
                d="M 1980 -60 L 1420 -60 Q 1520 190, 1580 340 Q 1620 460, 1495 520 Q 1390 570, 1465 655 Q 1600 715, 1980 680 Z"
                fill="url(#hz3l-hill-mid)"
                stroke="#86efac"
                strokeWidth="3"
              />
              {/* Lantau Island */}
              <path
                d="M 1290 505 Q 1410 460, 1515 515 Q 1545 595, 1410 635 Q 1280 620, 1290 505 Z"
                fill="url(#hz3l-hill-warm)"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>

            {/* Glowing Y-Shaped 55,000 m Crossing Route */}
            {/* Zhuhai -> Main Sea Viaduct -> Artificial Islands / Tunnel -> Hong Kong */}
            <path
              d="M 435 555 Q 690 560, 910 535 Q 1120 510, 1345 535"
              stroke="#fbbf24"
              strokeWidth="16"
              strokeLinecap="round"
              opacity="0.24"
              strokeDasharray={mainLen}
              strokeDashoffset={mainLen * (1 - routeP)}
            />
            <path
              d="M 435 555 Q 690 560, 910 535 Q 1120 510, 1345 535"
              stroke="#fbbf24"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={mainLen}
              strokeDashoffset={mainLen * (1 - routeP)}
            />
            {/* Macao branch */}
            <path
              d="M 415 710 Q 470 630, 560 560"
              stroke="#38bdf8"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={branchLen}
              strokeDashoffset={branchLen * (1 - routeP)}
            />

            {/* Underwater Tunnel dashed highlight between the two artificial islands */}
            {routeP > 0.55 && (
              <g>
                <line
                  x1="935"
                  y1="532"
                  x2="1145"
                  y2="518"
                  stroke="#22d3ee"
                  strokeWidth="10"
                  strokeDasharray="12 10"
                  filter="url(#hz3l-glow)"
                />
                {/* West & East Artificial Islands */}
                <ellipse cx="930" cy="533" rx="22" ry="12" fill="#f8fafc" stroke="#0284c7" strokeWidth="3" />
                <ellipse cx="1150" cy="518" rx="22" ry="12" fill="#f8fafc" stroke="#0284c7" strokeWidth="3" />
                <rect x="920" y="438" width="240" height="48" rx="12" fill="rgba(7,17,33,0.9)" stroke="#22d3ee" strokeWidth="2" />
                <text x="1040" y="468" textAnchor="middle" fill="#67e8f9" fontSize="16" fontWeight="800">
                  ISLANDS + TUNNEL
                </text>
              </g>
            )}

            {/* City Pins */}
            {[
              { x: 435, y: 555, label: "ZHUHAI", sub: "Mainland China", bx: 155, by: 485, c: "#fbbf24" },
              { x: 415, y: 710, label: "MACAO", sub: "SAR", bx: 185, by: 735, c: "#38bdf8" },
              { x: 1355, y: 535, label: "HONG KONG", sub: "Lantau Port", bx: 1390, by: 465, c: "#fbbf24" },
            ].map((pin) => (
              <g key={pin.label}>
                <circle cx={pin.x} cy={pin.y} r={20 * pulse} fill={pin.c} opacity="0.25" />
                <circle cx={pin.x} cy={pin.y} r="10" fill={pin.c} stroke="#ffffff" strokeWidth="3" />
                <rect x={pin.bx} y={pin.by} width="220" height="58" rx="14" fill="rgba(7,17,33,0.92)" stroke={pin.c} strokeWidth="2" />
                <text x={pin.bx + 18} y={pin.by + 26} fill="#ffffff" fontSize="19" fontWeight="900">
                  {pin.label}
                </text>
                <text x={pin.bx + 18} y={pin.by + 47} fill="#cbd5e1" fontSize="14" fontWeight="600">
                  {pin.sub}
                </text>
              </g>
            ))}

            {/* 55,000 m Total Crossing Banner */}
            {countPop > 0.02 && (
              <g opacity={countPop} transform="translate(960, 685)">
                <rect
                  x="-210"
                  y="-48"
                  width="420"
                  height="96"
                  rx="20"
                  fill="rgba(7, 17, 33, 0.94)"
                  stroke="#fbbf24"
                  strokeWidth="3"
                />
                <text x="0" y="-10" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800" letterSpacing="0.16em">
                  TOTAL SEA CROSSING
                </text>
                <text x="0" y="30" textAnchor="middle" fill="#ffffff" fontSize="40" fontWeight="900">
                  ~{meters.toLocaleString("en-US")} m
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Pearl River Delta Network"
            title="55,000 Metres Across the Sea"
            highlightText="55,000 Metres"
            accentColor={STUDIO_THEME.colors.amberGold}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
