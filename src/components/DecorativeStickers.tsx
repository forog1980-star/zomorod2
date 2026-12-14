import React, { useId } from 'react';
import { DecorativeStickerItem, StickerKind } from '../types/story';
import {
  getStickerMeta,
  isStickerVisibleOnSlide,
} from '../utils/stickerVectors';

interface StickerGraphicProps {
  kind: StickerKind;
  size?: number;
  className?: string;
}

/**
 * Pure React SVG vector stickers for emerald stone and artisanal bread & coffee elements.
 */
export const StickerGraphic: React.FC<StickerGraphicProps> = ({
  kind,
  size = 44,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {kind === 'emerald-stone' && (
        <>
          <defs>
            <linearGradient id={`${uid}-em-bg`} x1="20" y1="12" x2="100" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFDF7" />
              <stop offset="100%" stopColor="#F2ECE0" />
            </linearGradient>
            <linearGradient id={`${uid}-em-gold`} x1="18" y1="10" x2="102" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F7E3A8" />
              <stop offset="48%" stopColor="#C89F48" />
              <stop offset="100%" stopColor="#EED590" />
            </linearGradient>
            <linearGradient id={`${uid}-em-body`} x1="30" y1="18" x2="90" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="30%" stopColor="#10B981" />
              <stop offset="70%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id={`${uid}-em-table`} x1="40" y1="30" x2="82" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="42%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
          <polygon
            points="40,7 80,7 104,31 104,89 80,113 40,113 16,89 16,31"
            fill={`url(#${uid}-em-bg)`}
            stroke={`url(#${uid}-em-gold)`}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <polygon
            points="43,13 77,13 98,34 98,86 77,107 43,107 22,86 22,34"
            fill="none"
            stroke="#C89F48"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <polygon
            points="44,19 76,19 92,35 92,85 76,101 44,101 28,85 28,35"
            fill={`url(#${uid}-em-body)`}
            stroke={`url(#${uid}-em-gold)`}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <polygon points="44,19 76,19 69,31 51,31" fill="#A7F3D0" fillOpacity="0.78" />
          <polygon points="44,19 51,31 40,42 28,35" fill="#D1FAE5" fillOpacity="0.68" />
          <polygon points="76,19 92,35 80,42 69,31" fill="#34D399" fillOpacity="0.56" />
          <polygon points="28,35 40,42 40,78 28,85" fill="#34D399" fillOpacity="0.46" />
          <polygon points="92,35 92,85 80,78 80,42" fill="#064E3B" fillOpacity="0.58" />
          <polygon points="28,85 40,78 51,89 44,101" fill="#047857" fillOpacity="0.62" />
          <polygon points="92,85 76,101 69,89 80,78" fill="#022C22" fillOpacity="0.68" />
          <polygon points="51,89 69,89 76,101 44,101" fill="#065F46" fillOpacity="0.76" />
          <polygon
            points="51,31 69,31 80,42 80,78 69,89 51,89 40,78 40,42"
            fill={`url(#${uid}-em-table)`}
            stroke="#A7F3D0"
            strokeOpacity="0.6"
            strokeWidth="1.3"
          />
          <polygon points="52,35 67,35 47,68 43,45" fill="#ECFDF5" fillOpacity="0.42" />
          <line x1="46" y1="79" x2="73" y2="45" stroke="#D1FAE5" strokeOpacity="0.34" strokeWidth="1.3" />
          <path d="M90 14 L92.2 20.8 L99 23 L92.2 25.2 L90 32 L87.8 25.2 L81 23 L87.8 20.8 Z" fill="#F3D68A" />
          <path d="M24 91 L25.4 95.6 L30 97 L25.4 98.4 L24 103 L22.6 98.4 L18 97 L22.6 95.6 Z" fill="#C89F48" />
        </>
      )}

      {kind === 'croissant' && (
        <>
          <defs>
            <linearGradient id={`${uid}-cr-main`} x1="20" y1="26" x2="102" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5C97B" />
              <stop offset="48%" stopColor="#D98A36" />
              <stop offset="100%" stopColor="#9A5319" />
            </linearGradient>
            <linearGradient id={`${uid}-cr-hi`} x1="36" y1="24" x2="80" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FCE4B3" />
              <stop offset="100%" stopColor="#E49E48" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="#FFFDF8" fillOpacity="0.94" stroke="#DEC9A8" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="45" fill="none" stroke="#C89B5B" strokeOpacity="0.35" strokeWidth="1.1" strokeDasharray="3 3" />
          <path
            d="M23 76 C19 64, 24 47, 36 39 C46 32, 74 32, 84 39 C96 47, 101 64, 97 76 C93 84, 83 84, 78 78 C72 71, 67 69, 60 69 C53 69, 48 71, 42 78 C37 84, 27 84, 23 76 Z"
            fill={`url(#${uid}-cr-main)`}
            stroke="#6B3710"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M44 36 C51 28, 69 28, 76 36 C80 48, 78 63, 73 72 C65 69, 55 69, 47 72 C42 63, 40 48, 44 36 Z"
            fill={`url(#${uid}-cr-hi)`}
            stroke="#6B3710"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M35 42 C31 53, 33 65, 39 74" fill="none" stroke="#6B3710" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M85 42 C89 53, 87 65, 81 74" fill="none" stroke="#6B3710" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 56 C24 63, 25 71, 29 76" fill="none" stroke="#6B3710" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M93 56 C96 63, 95 71, 91 76" fill="none" stroke="#6B3710" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M51 39 C56 35, 64 35, 69 39" fill="none" stroke="#FFF6E2" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M52 50 C57 47, 63 47, 68 50" fill="none" stroke="#FFF6E2" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.65" />
          <path d="M38 48 C36 53, 37 59, 39 63" fill="none" stroke="#FCE6BE" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.7" />
        </>
      )}

      {kind === 'wheat-sheaf' && (
        <>
          <defs>
            <linearGradient id={`${uid}-wh-grain`} x1="30" y1="16" x2="90" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F6DA98" />
              <stop offset="55%" stopColor="#D29E47" />
              <stop offset="100%" stopColor="#9A6B23" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="#FFFDF8" fillOpacity="0.92" stroke="#D8C299" strokeWidth="2.2" />
          <path d="M36 100 C44 82, 54 62, 65 24" fill="none" stroke="#8F6321" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M46 100 C55 86, 66 72, 82 40" fill="none" stroke="#9B6E29" strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="64" cy="23" rx="4.6" ry="8.5" transform="rotate(14 64 23)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="54" cy="33" rx="4.8" ry="9" transform="rotate(-24 54 33)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="69" cy="37" rx="4.8" ry="9" transform="rotate(34 69 37)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="48" cy="48" rx="5" ry="9.5" transform="rotate(-24 48 48)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="64" cy="52" rx="5" ry="9.5" transform="rotate(34 64 52)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="43" cy="64" rx="5" ry="9.5" transform="rotate(-22 43 64)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="59" cy="68" rx="5" ry="9.5" transform="rotate(34 59 68)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.5" />
          <ellipse cx="83" cy="39" rx="4" ry="7.4" transform="rotate(26 83 39)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.4" />
          <ellipse cx="75" cy="54" rx="4.2" ry="7.8" transform="rotate(42 75 54)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.4" />
          <ellipse cx="70" cy="70" rx="4.2" ry="7.8" transform="rotate(46 70 70)" fill={`url(#${uid}-wh-grain)`} stroke="#754D14" strokeWidth="1.4" />
          <path d="M66 15 L69 9 M50 25 L46 18 M75 30 L81 24 M86 32 L92 26" stroke="#B68635" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M37 86 C45 83, 52 85, 57 90" fill="none" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}

      {kind === 'sourdough-loaf' && (
        <>
          <defs>
            <linearGradient id={`${uid}-sd-crust`} x1="20" y1="30" x2="98" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E7B374" />
              <stop offset="52%" stopColor="#B97335" />
              <stop offset="100%" stopColor="#764118" />
            </linearGradient>
            <linearGradient id={`${uid}-sd-crumb`} x1="40" y1="42" x2="78" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF5DE" />
              <stop offset="100%" stopColor="#E8C690" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="#FFFDF8" fillOpacity="0.94" stroke="#DEC9A8" strokeWidth="2.2" />
          <ellipse cx="60" cy="87" rx="37" ry="6" fill="#5C3618" fillOpacity="0.16" />
          <path
            d="M21 76 C21 48, 37 33, 60 33 C83 33, 99 48, 99 76 C99 83, 91 87, 60 87 C29 87, 21 83, 21 76 Z"
            fill={`url(#${uid}-sd-crust)`}
            stroke="#5E3112"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <ellipse cx="59" cy="46" rx="23" ry="9" fill="#FFF9EC" fillOpacity="0.26" />
          <path
            d="M39 51 C47 45, 57 44, 66 49 C57 54, 47 56, 39 51 Z"
            fill={`url(#${uid}-sd-crumb)`}
            stroke="#6D3915"
            strokeWidth="1.8"
          />
          <path
            d="M47 64 C57 58, 70 57, 81 62 C70 68, 57 69, 47 64 Z"
            fill={`url(#${uid}-sd-crumb)`}
            stroke="#6D3915"
            strokeWidth="1.8"
          />
          <path d="M31 66 C35 62, 41 61, 45 63" fill="none" stroke="#FCE7C4" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
          <path d="M46 25 C44 21, 48 18, 46 14" fill="none" stroke="#B97A42" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.72" />
          <path d="M60 23 C58 18, 62 15, 60 11" fill="none" stroke="#B97A42" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.82" />
          <path d="M74 25 C72 21, 76 18, 74 14" fill="none" stroke="#B97A42" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.72" />
        </>
      )}

      {kind === 'coffee-beans' && (
        <>
          <defs>
            <linearGradient id={`${uid}-cb-dark`} x1="24" y1="22" x2="94" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5A3C" />
              <stop offset="48%" stopColor="#56321F" />
              <stop offset="100%" stopColor="#2D170C" />
            </linearGradient>
            <linearGradient id={`${uid}-cb-warm`} x1="36" y1="30" x2="98" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A6714B" />
              <stop offset="52%" stopColor="#6B3F26" />
              <stop offset="100%" stopColor="#3B2012" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="#FFFDF8" fillOpacity="0.94" stroke="#D8C4AE" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="45" fill="none" stroke="#7A4C2F" strokeOpacity="0.28" strokeWidth="1.1" strokeDasharray="3 3" />
          <g transform="translate(46 47) rotate(-28)">
            <ellipse cx="0" cy="0" rx="18" ry="25" fill={`url(#${uid}-cb-dark)`} stroke="#261209" strokeWidth="2.2" />
            <path d="M0 -23 C-5 -9, 5 9, 0 23" fill="none" stroke="#E8C9A6" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.82" />
            <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#C5936B" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.52" />
          </g>
          <g transform="translate(73 72) rotate(26)">
            <ellipse cx="0" cy="0" rx="18.5" ry="25.5" fill={`url(#${uid}-cb-warm)`} stroke="#261209" strokeWidth="2.2" />
            <path d="M0 -23.5 C5 -9, -5 9, 0 23.5" fill="none" stroke="#F0D4B4" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.86" />
            <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#D7AA82" strokeWidth="1.9" strokeLinecap="round" strokeOpacity="0.58" />
          </g>
          <path d="M77 27 C86 24, 92 29, 89 38 C81 40, 75 35, 77 27 Z" fill="#10B981" stroke="#065F46" strokeWidth="1.6" />
          <path d="M78 36 L87 28" stroke="#A7F3D0" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}

      {kind === 'coffee-cup' && (
        <>
          <defs>
            <linearGradient id={`${uid}-cc-cup`} x1="28" y1="42" x2="88" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#F1ECE2" />
              <stop offset="100%" stopColor="#DBD1C1" />
            </linearGradient>
            <linearGradient id={`${uid}-cc-crema`} x1="34" y1="44" x2="78" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9B643D" />
              <stop offset="100%" stopColor="#532E1A" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="#FFFDF8" fillOpacity="0.94" stroke="#D8C4AE" strokeWidth="2.2" />
          <path d="M44 37 C41 31, 47 26, 44 19" fill="none" stroke="#9B6C44" strokeWidth="2.3" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M56 35 C53 28, 59 23, 56 15" fill="none" stroke="#9B6C44" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.92" />
          <path d="M68 37 C65 31, 71 26, 68 19" fill="none" stroke="#9B6C44" strokeWidth="2.3" strokeLinecap="round" strokeOpacity="0.85" />
          <ellipse cx="57" cy="89" rx="34" ry="7.5" fill="#E6DDD0" stroke="#4D3525" strokeWidth="2.2" />
          <ellipse cx="57" cy="88" rx="22" ry="3.5" fill="#CFC2AE" fillOpacity="0.55" />
          <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#4D3525" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#F8F5EE" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M31 48 L83 48 L80 73 C78 82, 69 87, 57 87 C45 87, 36 82, 34 73 Z"
            fill={`url(#${uid}-cc-cup)`}
            stroke="#4D3525"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <ellipse cx="57" cy="48" rx="26" ry="6.2" fill={`url(#${uid}-cc-crema)`} stroke="#4D3525" strokeWidth="2.2" />
          <path
            d="M57 50.5 C54 47.5, 50 47.5, 52 45.8 C53.5 44.6, 55.8 45.5, 57 47 C58.2 45.5, 60.5 44.6, 62 45.8 C64 47.5, 60 47.5, 57 50.5 Z"
            fill="#FFF7E8"
          />
          <polygon points="57,61 61,66 57,71 53,66" fill="#10B981" stroke="#047857" strokeWidth="1.2" />
        </>
      )}
    </svg>
  );
};

interface SlideStickersOverlayProps {
  stickers: DecorativeStickerItem[];
  slideNumber: 1 | 2 | 3;
  visible?: boolean;
  compact?: boolean;
}

export const SlideStickersOverlay: React.FC<SlideStickersOverlayProps> = ({
  stickers,
  slideNumber,
  visible = true,
  compact = false,
}) => {
  if (!visible || !stickers || stickers.length === 0) return null;

  const activeItems = stickers.filter((s) =>
    isStickerVisibleOnSlide(s, slideNumber)
  );
  if (activeItems.length === 0) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {activeItems.map((sticker) => {
        const meta = getStickerMeta(sticker.kind);
        const baseWidthPct = compact ? 18.5 : 20.5;
        return (
          <div
            key={sticker.id}
            title={meta.label}
            className="absolute will-change-transform"
            style={{
              left: `${sticker.x}%`,
              top: `${sticker.y}%`,
              width: `${baseWidthPct}%`,
              aspectRatio: '1 / 1',
              opacity: Math.max(0.15, Math.min(1, sticker.opacity / 100)),
              transform: `translate(-50%, -50%) scale(${sticker.scale}) rotate(${sticker.rotation}deg)`,
              filter: 'drop-shadow(0 3px 6px rgba(23, 23, 21, 0.18))',
            }}
          >
            <StickerGraphic
              kind={sticker.kind}
              size={120}
              className="h-full w-full"
            />
          </div>
        );
      })}
    </div>
  );
};
