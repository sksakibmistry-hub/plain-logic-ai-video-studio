import React from "react";

type SvgDefsProps = {
  prefix: string;
};

/**
 * Shared 2D SVG gradients, highlights, soft shadows, and glow filters
 * used across Plain Logic documentary scenes.
 */
export const StudioSvgDefs: React.FC<SvgDefsProps> = ({ prefix }) => (
  <defs>
    {/* Deep documentary sky gradient */}
    <linearGradient id={`${prefix}-sky-day`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#08203e" />
      <stop offset="45%" stopColor="#1d4ed8" />
      <stop offset="82%" stopColor="#38bdf8" />
      <stop offset="100%" stopColor="#bae6fd" />
    </linearGradient>

    {/* Golden hour twilight sky */}
    <linearGradient id={`${prefix}-sky-dusk`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#09152b" />
      <stop offset="45%" stopColor="#1e3a5f" />
      <stop offset="80%" stopColor="#3b82f6" stopOpacity="0.7" />
      <stop offset="100%" stopColor="#fde68a" stopOpacity="0.85" />
    </linearGradient>

    {/* Layered terrain gradients (far -> near) */}
    <linearGradient id={`${prefix}-hill-far`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#3b6ea5" />
      <stop offset="100%" stopColor="#1e3a5f" />
    </linearGradient>
    <linearGradient id={`${prefix}-hill-mid`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#15803d" />
      <stop offset="55%" stopColor="#166534" />
      <stop offset="100%" stopColor="#052e16" />
    </linearGradient>
    <linearGradient id={`${prefix}-hill-warm`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#65a30d" />
      <stop offset="50%" stopColor="#15803d" />
      <stop offset="100%" stopColor="#064e3b" />
    </linearGradient>

    {/* Tarn River water gradient */}
    <linearGradient id={`${prefix}-river`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#0284c7" />
      <stop offset="50%" stopColor="#38bdf8" />
      <stop offset="100%" stopColor="#0369a1" />
    </linearGradient>

    {/* Concrete pier sunlit & shadowed 2D shading */}
    <linearGradient id={`${prefix}-concrete-light`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#f1f5f9" />
      <stop offset="60%" stopColor="#cbd5e1" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>
    <linearGradient id={`${prefix}-concrete-shadow`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#64748b" />
      <stop offset="100%" stopColor="#334155" />
    </linearGradient>

    {/* Steel pylon & deck metallic gradient */}
    <linearGradient id={`${prefix}-steel-pylon`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="45%" stopColor="#e2e8f0" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>
    <linearGradient id={`${prefix}-steel-deck`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#f8fafc" />
      <stop offset="45%" stopColor="#64748b" />
      <stop offset="100%" stopColor="#1e293b" />
    </linearGradient>

    {/* Eiffel warm iron-bronze gradient */}
    <linearGradient id={`${prefix}-eiffel-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fcd34d" />
      <stop offset="50%" stopColor="#d97706" />
      <stop offset="100%" stopColor="#78350f" />
    </linearGradient>

    {/* Sea strait & crimson-white steel tower gradients */}
    <linearGradient id={`${prefix}-sea-strait`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#0284c7" />
      <stop offset="55%" stopColor="#0369a1" />
      <stop offset="100%" stopColor="#082f49" />
    </linearGradient>
    <linearGradient id={`${prefix}-tower-crimson`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ef4444" />
      <stop offset="55%" stopColor="#dc2626" />
      <stop offset="100%" stopColor="#991b1b" />
    </linearGradient>
    <linearGradient id={`${prefix}-tower-white`} x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="60%" stopColor="#e2e8f0" />
      <stop offset="100%" stopColor="#94a3b8" />
    </linearGradient>

    {/* Soft documentary drop shadow */}
    <filter id={`${prefix}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#020617" floodOpacity="0.45" />
    </filter>

    {/* Crisp luminous glow for energy/tension lines */}
    <filter id={`${prefix}-glow`} x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    {/* Subtle blueprint/technical grid */}
    <pattern id={`${prefix}-grid`} width="60" height="60" patternUnits="userSpaceOnUse">
      <path
        d="M 60 0 L 0 0 0 60"
        fill="none"
        stroke="rgba(148, 163, 184, 0.14)"
        strokeWidth="1"
      />
    </pattern>
  </defs>
);
