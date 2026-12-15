import React from 'react';

interface EmeraldGemProps {
  className?: string;
  size?: number;
}

export function getZomorodGemAssetUrl(): string {
  return `${import.meta.env.BASE_URL}assets/zomorod-gem.png`;
}

export function getZomorodLogo1AssetUrl(): string {
  return `${import.meta.env.BASE_URL}assets/aistudio/1_e6bf0efe.PNG`;
}

/**
 * Official faceted emerald crystal extracted from the center of the
 * Zomorod Café & Bakery brand emblem.
 */
export const EmeraldGem: React.FC<EmeraldGemProps> = ({
  className = '',
  size = 20,
}) => {
  return (
    <img
      src={getZomorodGemAssetUrl()}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      draggable={false}
      className={`inline-block object-contain select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
