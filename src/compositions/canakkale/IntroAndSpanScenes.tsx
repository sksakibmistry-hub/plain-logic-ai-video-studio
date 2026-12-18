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

/**
 * Scene 1: Twilight Dardanelles intro using canakkale-twilight.jpg
 * framed cleanly in 16:9 with an atmospheric blurred backdrop + parallax photo panel.
 */
export const CanakkaleIntroScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [10, 44], [0, 320], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.09]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -12, y: 6, zoom: 1.02 },
          { frame: duration, x: 10, y: -6, zoom: 1.08 },
        ]}
      >
        {/* Softened full-bleed twilight sky & reflection backdrop */}
        <ParallaxLayer depth={0.3} baseScale={1.12}>
          <Img
            src={staticFile("images/canakkale-twilight.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 42%",
              filter: "blur(26px) brightness(0.45) saturate(1.35)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(125deg, rgba(7,17,33,0.88) 0%, rgba(127,29,29,0.28) 55%, rgba(7,17,33,0.75) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Left editorial typography lockup */}
        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 230,
              width: 860,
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
                backgroundColor: "rgba(220, 38, 38, 0.2)",
                border: "1.5px solid rgba(248, 113, 113, 0.6)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#fecaca",
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: "#ef4444",
                }}
              />
              Dardanelles Strait • Türkiye
            </div>
            <h1
              style={{
                fontSize: 92,
                fontWeight: 900,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.04,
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
                marginTop: 26,
                background: "linear-gradient(90deg, #ef4444 0%, #ffffff 55%, #fbbf24 100%)",
              }}
            />
          </div>

          {/* Crisp vertical twilight showcase frame on right */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 105,
              width: 580,
              height: 760,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(255, 255, 255, 0.22)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.75)",
              opacity: cardSpring,
              transform: `translateY(${(1 - cardSpring) * 34}px)`,
            }}
          >
            <Img
              src={staticFile("images/canakkale-twilight.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 45%",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: World-Record 2,023 m main span between the two red-and-white towers.
 */
export const MainSpan2023Scene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const towerGrow = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const cableDraw = interpolate(frame, [26, 78], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rulerDraw = interpolate(frame, [48, 125], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spanCount = useAnimatedMetric(48, 125, 0, 2023);
  const waveShift = Math.sin(frame * 0.08) * 20;

  const leftTowerX = 480;
  const rightTowerX = 1440;
  const waterY = 770;
  const deckY = 635;
  const towerTopY = 250;
  const towerCurTopY = waterY - (waterY - towerTopY) * towerGrow;

  const mainCableY = (x: number): number => {
    if (x < leftTowerX) {
      const t = (x - 100) / (leftTowerX - 100);
      const u = 1 - t;
      return u * u * 645 + 2 * u * t * 500 + t * t * towerTopY;
    }
    if (x > rightTowerX) {
      const t = (x - rightTowerX) / (1820 - rightTowerX);
      const u = 1 - t;
      return u * u * towerTopY + 2 * u * t * 500 + t * t * 645;
    }
    const t = (x - leftTowerX) / (rightTowerX - leftTowerX);
    const u = 1 - t;
    return u * u * towerTopY + 2 * u * t * (deckY + 340) + t * t * towerTopY;
  };

  const suspenders = [
    180, 250, 320, 390, 550, 620, 690, 760, 830, 900, 960, 1020, 1090, 1160,
    1230, 1300, 1370, 1530, 1600, 1670, 1740,
  ];

  const renderRedWhiteTower = (cx: number) => {
    const h = waterY - towerCurTopY;
    const band1 = towerCurTopY + h * 0.34;
    const band2 = towerCurTopY + h * 0.66;
    return (
      <g filter="url(#c2h-shadow)">
        {/* Caisson footing */}
        <rect x={cx - 42} y={waterY - 18} width="84" height="36" rx="6" fill="#334155" />
        {/* Red-and-white segmented twin shafts */}
        <rect x={cx - 24} y={towerCurTopY} width="18" height={Math.max(0, band1 - towerCurTopY)} rx="2" fill="url(#c2h-tower-crimson)" />
        <rect x={cx + 6} y={towerCurTopY} width="18" height={Math.max(0, band1 - towerCurTopY)} rx="2" fill="url(#c2h-tower-crimson)" />

        <rect x={cx - 25} y={band1} width="20" height={Math.max(0, band2 - band1)} fill="url(#c2h-tower-white)" />
        <rect x={cx + 5} y={band1} width="20" height={Math.max(0, band2 - band1)} fill="url(#c2h-tower-white)" />

        <rect x={cx - 27} y={band2} width="22" height={Math.max(0, waterY - 14 - band2)} fill="url(#c2h-tower-crimson)" />
        <rect x={cx + 5} y={band2} width="22" height={Math.max(0, waterY - 14 - band2)} fill="url(#c2h-tower-crimson)" />

        {/* Crossbeams */}
        <rect x={cx - 22} y={towerCurTopY + 12} width="44" height="14" rx="3" fill="#ffffff" opacity={towerGrow} />
        <rect x={cx - 24} y={band1 + 20} width="48" height="14" rx="3" fill="#ffffff" opacity={towerGrow} />
        <circle cx={cx} cy={towerCurTopY} r="7" fill="#fbbf24" opacity={towerGrow} />
      </g>
    );
  };

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 16, zoom: 1.0 },
          { frame: duration, x: 0, y: -12, zoom: 1.07 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c2" />
            <rect width="1920" height="1080" fill="url(#c2-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#c2-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c2m" />
            <path
              d="M -60 725 Q 240 650, 520 740 L 1400 740 Q 1680 645, 1980 720 L 1980 1080 L -60 1080 Z"
              fill="url(#c2m-hill-far)"
              opacity="0.7"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c2h" />

            {/* Dardanelles water plane */}
            <rect x="0" y={waterY} width="1920" height="310" fill="url(#c2h-sea-strait)" />
            <g transform={`translate(${waveShift}, 0)`} opacity="0.4">
              <path d="M 40 815 Q 240 802, 440 815 T 840 815 T 1240 815 T 1640 815 T 1940 815" stroke="#7dd3fc" strokeWidth="3.5" fill="none" />
              <path d="M 100 865 Q 320 852, 540 865 T 980 865 T 1420 865 T 1860 865" stroke="#38bdf8" strokeWidth="3" fill="none" />
            </g>

            {/* Vertical suspenders */}
            {suspenders.map((x) => {
              const yTop = mainCableY(x);
              return (
                <line
                  key={x}
                  x1={x}
                  y1={yTop}
                  x2={x}
                  y2={deckY}
                  stroke="#bae6fd"
                  strokeWidth="2.5"
                  opacity={cableDraw * 0.85}
                />
              );
            })}

            {/* Enormous main suspension cables */}
            <path
              d={`M 100 645 Q 290 500 ${leftTowerX} ${towerTopY} Q 960 ${deckY + 340} ${rightTowerX} ${towerTopY} Q 1630 500 1820 645`}
              stroke="#e2e8f0"
              strokeWidth="7"
              fill="none"
              strokeDasharray="2400"
              strokeDashoffset={2400 * (1 - cableDraw)}
            />

            {/* Road deck */}
            <rect
              x="70"
              y={deckY - 12}
              width={1780 * towerGrow}
              height="18"
              rx="4"
              fill="url(#c2h-steel-deck)"
            />

            {renderRedWhiteTower(leftTowerX)}
            {renderRedWhiteTower(rightTowerX)}

            {/* Glowing 2,023 m main span dimension bar between towers */}
            <g opacity={Math.min(1, rulerDraw * 2)}>
              <line
                x1={leftTowerX}
                y1="220"
                x2={leftTowerX}
                y2="345"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
              <line
                x1={rightTowerX}
                y1="220"
                x2={rightTowerX}
                y2="345"
                stroke="#fbbf24"
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
              <line
                x1={leftTowerX}
                y1="305"
                x2={leftTowerX + (rightTowerX - leftTowerX) * rulerDraw}
                y2="305"
                stroke="#fbbf24"
                strokeWidth="5"
                filter="url(#c2h-glow)"
              />
              <rect
                x="785"
                y="265"
                width="350"
                height="80"
                rx="18"
                fill="rgba(7, 17, 33, 0.94)"
                stroke="#fbbf24"
                strokeWidth="3"
              />
              <text
                x="960"
                y="296"
                textAnchor="middle"
                fill="#fde68a"
                fontSize="15"
                fontWeight="800"
                letterSpacing="0.16em"
              >
                TOWER-TO-TOWER SPAN
              </text>
              <text
                x="960"
                y="333"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="36"
                fontWeight="900"
              >
                {spanCount.toLocaleString("en-US")} m
              </text>
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="World-Record Main Span"
            title="2,023 Metres Between Two Towers"
            highlightText="2,023 Metres"
            accentColor={STUDIO_THEME.colors.amberGold}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
