import React, { useId } from 'react';

interface EmeraldGemProps {
  className?: string;
  size?: number;
}

/**
 * Artisanal octagonal emerald-cut gemstone vector emblem with step-cut facets,
 * luminous jade highlights, and a fine champagne-gold rim.
 */
export const EmeraldGem: React.FC<EmeraldGemProps> = ({
  className = '',
  size = 20,
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={Math.round(size * 1.18)}
      viewBox="0 0 64 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`em-body-${uid}`}
          x1="10"
          y1="6"
          x2="54"
          y2="70"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="32%" stopColor="#10B981" />
          <stop offset="72%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>

        <linearGradient
          id={`em-table-${uid}`}
          x1="18"
          y1="16"
          x2="48"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="38%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#065F46" />
        </linearGradient>

        <linearGradient
          id={`em-gold-${uid}`}
          x1="8"
          y1="4"
          x2="56"
          y2="72"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F5E1A4" />
          <stop offset="50%" stopColor="#C9A24B" />
          <stop offset="100%" stopColor="#F3DC9B" />
        </linearGradient>
      </defs>

      {/* Outer octagonal emerald silhouette with fine gold setting */}
      <polygon
        points="18,4 46,4 60,18 60,58 46,72 18,72 4,58 4,18"
        fill={`url(#em-body-${uid})`}
        stroke={`url(#em-gold-${uid})`}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Top crown bright facet */}
      <polygon points="18,4 46,4 40,15 24,15" fill="#A7F3D0" fillOpacity="0.72" />
      {/* Upper-left bevel */}
      <polygon points="18,4 24,15 15,24 4,18" fill="#D1FAE5" fillOpacity="0.65" />
      {/* Upper-right bevel */}
      <polygon points="46,4 60,18 49,24 40,15" fill="#34D399" fillOpacity="0.55" />
      {/* Left step facet */}
      <polygon points="4,18 15,24 15,52 4,58" fill="#34D399" fillOpacity="0.48" />
      {/* Right deep facet */}
      <polygon points="60,18 60,58 49,52 49,24" fill="#064E3B" fillOpacity="0.55" />
      {/* Bottom-left bevel */}
      <polygon points="4,58 15,52 24,61 18,72" fill="#047857" fillOpacity="0.6" />
      {/* Bottom-right deep shadow bevel */}
      <polygon points="60,58 46,72 40,61 49,52" fill="#022C22" fillOpacity="0.62" />
      {/* Bottom pavilion facet */}
      <polygon points="24,61 40,61 46,72 18,72" fill="#065F46" fillOpacity="0.72" />

      {/* Inner emerald-cut table */}
      <polygon
        points="24,15 40,15 49,24 49,52 40,61 24,61 15,52 15,24"
        fill={`url(#em-table-${uid})`}
        stroke="#A7F3D0"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Crisp internal specular sheen */}
      <polygon
        points="25,18 38,18 22,42 18,26"
        fill="#ECFDF5"
        fillOpacity="0.38"
      />
      <line
        x1="21"
        y1="52"
        x2="43"
        y2="25"
        stroke="#D1FAE5"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
    </svg>
  );
};
