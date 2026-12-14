import {
  DecorativeStickerItem,
  StickerKind,
  StickerSlideScope,
} from '../types/story';

export interface StickerCatalogMeta {
  kind: StickerKind;
  label: string;
  group: 'emerald' | 'bread' | 'coffee';
  groupLabel: string;
  defaultSlide: StickerSlideScope;
  defaultX: number;
  defaultY: number;
  defaultScale: number;
  defaultRotation: number;
  defaultOpacity: number;
}

export const STICKER_CATALOG: StickerCatalogMeta[] = [
  {
    kind: 'emerald-stone',
    label: 'سنگ زمرد گرافیکی',
    group: 'emerald',
    groupLabel: 'نشان زمرد',
    defaultSlide: 1,
    defaultX: 18,
    defaultY: 19,
    defaultScale: 1,
    defaultRotation: -8,
    defaultOpacity: 96,
  },
  {
    kind: 'croissant',
    label: 'کروسان طلایی',
    group: 'bread',
    groupLabel: 'المان نان',
    defaultSlide: 1,
    defaultX: 83,
    defaultY: 75,
    defaultScale: 0.95,
    defaultRotation: 12,
    defaultOpacity: 94,
  },
  {
    kind: 'wheat-sheaf',
    label: 'خوشه گندم نانوایی',
    group: 'bread',
    groupLabel: 'المان نان',
    defaultSlide: 2,
    defaultX: 85,
    defaultY: 57,
    defaultScale: 0.95,
    defaultRotation: 14,
    defaultOpacity: 90,
  },
  {
    kind: 'sourdough-loaf',
    label: 'نان ساوردو دست‌پز',
    group: 'bread',
    groupLabel: 'المان نان',
    defaultSlide: 2,
    defaultX: 16,
    defaultY: 57,
    defaultScale: 0.92,
    defaultRotation: -10,
    defaultOpacity: 92,
  },
  {
    kind: 'coffee-beans',
    label: 'دانه‌های قهوه',
    group: 'coffee',
    groupLabel: 'المان قهوه',
    defaultSlide: 3,
    defaultX: 84,
    defaultY: 60,
    defaultScale: 0.9,
    defaultRotation: -12,
    defaultOpacity: 90,
  },
  {
    kind: 'coffee-cup',
    label: 'فنجان قهوه داغ',
    group: 'coffee',
    groupLabel: 'المان قهوه',
    defaultSlide: 3,
    defaultX: 16,
    defaultY: 60,
    defaultScale: 0.95,
    defaultRotation: 8,
    defaultOpacity: 94,
  },
];

export function getStickerMeta(kind: StickerKind): StickerCatalogMeta {
  return (
    STICKER_CATALOG.find((item) => item.kind === kind) ?? STICKER_CATALOG[0]
  );
}

export function createStickerFromKind(
  kind: StickerKind,
  overrides?: Partial<DecorativeStickerItem>
): DecorativeStickerItem {
  const meta = getStickerMeta(kind);
  return {
    id: `stk-${kind}`,
    kind,
    enabled: true,
    slides: meta.defaultSlide,
    x: meta.defaultX,
    y: meta.defaultY,
    scale: meta.defaultScale,
    rotation: meta.defaultRotation,
    opacity: meta.defaultOpacity,
    ...overrides,
  };
}

export function createDefaultStickers(): DecorativeStickerItem[] {
  return [
    createStickerFromKind('emerald-stone', {
      enabled: true,
      slides: 1,
      x: 18,
      y: 19,
      scale: 0.95,
      rotation: -8,
      opacity: 96,
    }),
    createStickerFromKind('wheat-sheaf', {
      enabled: true,
      slides: 2,
      x: 86,
      y: 56,
      scale: 0.9,
      rotation: 16,
      opacity: 88,
    }),
    createStickerFromKind('coffee-beans', {
      enabled: true,
      slides: 3,
      x: 84,
      y: 60,
      scale: 0.9,
      rotation: -12,
      opacity: 90,
    }),
  ];
}

export function isStickerVisibleOnSlide(
  sticker: DecorativeStickerItem,
  slideNumber: 1 | 2 | 3
): boolean {
  if (!sticker.enabled) return false;
  return sticker.slides === 'all' || sticker.slides === slideNumber;
}

/**
 * Pure vector inner markup (120x120 coordinate space) for each sticker.
 * Used identically across React live preview, Canvas 1080x1920 PNG export,
 * and editable multi-layer SVG export.
 */
export function getStickerInnerSvg(kind: StickerKind, uid: string): string {
  switch (kind) {
    case 'emerald-stone':
      return `
        <defs>
          <linearGradient id="${uid}-em-bg" x1="20" y1="12" x2="100" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF7"/>
            <stop offset="100%" stop-color="#F2ECE0"/>
          </linearGradient>
          <linearGradient id="${uid}-em-gold" x1="18" y1="10" x2="102" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F7E3A8"/>
            <stop offset="48%" stop-color="#C89F48"/>
            <stop offset="100%" stop-color="#EED590"/>
          </linearGradient>
          <linearGradient id="${uid}-em-body" x1="30" y1="18" x2="90" y2="102" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#6EE7B7"/>
            <stop offset="30%" stop-color="#10B981"/>
            <stop offset="70%" stop-color="#047857"/>
            <stop offset="100%" stop-color="#064E3B"/>
          </linearGradient>
          <linearGradient id="${uid}-em-table" x1="40" y1="30" x2="82" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#A7F3D0"/>
            <stop offset="42%" stop-color="#10B981"/>
            <stop offset="100%" stop-color="#065F46"/>
          </linearGradient>
        </defs>
        <!-- Die-cut cream sticker backing with warm champagne-gold border -->
        <polygon points="40,7 80,7 104,31 104,89 80,113 40,113 16,89 16,31" fill="url(#${uid}-em-bg)" stroke="url(#${uid}-em-gold)" stroke-width="2.6" stroke-linejoin="round"/>
        <polygon points="43,13 77,13 98,34 98,86 77,107 43,107 22,86 22,34" fill="none" stroke="#C89F48" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="3 3"/>
        <!-- Octagonal step-cut emerald stone -->
        <polygon points="44,19 76,19 92,35 92,85 76,101 44,101 28,85 28,35" fill="url(#${uid}-em-body)" stroke="url(#${uid}-em-gold)" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Facets -->
        <polygon points="44,19 76,19 69,31 51,31" fill="#A7F3D0" fill-opacity="0.78"/>
        <polygon points="44,19 51,31 40,42 28,35" fill="#D1FAE5" fill-opacity="0.68"/>
        <polygon points="76,19 92,35 80,42 69,31" fill="#34D399" fill-opacity="0.56"/>
        <polygon points="28,35 40,42 40,78 28,85" fill="#34D399" fill-opacity="0.46"/>
        <polygon points="92,35 92,85 80,78 80,42" fill="#064E3B" fill-opacity="0.58"/>
        <polygon points="28,85 40,78 51,89 44,101" fill="#047857" fill-opacity="0.62"/>
        <polygon points="92,85 76,101 69,89 80,78" fill="#022C22" fill-opacity="0.68"/>
        <polygon points="51,89 69,89 76,101 44,101" fill="#065F46" fill-opacity="0.76"/>
        <!-- Inner emerald table -->
        <polygon points="51,31 69,31 80,42 80,78 69,89 51,89 40,78 40,42" fill="url(#${uid}-em-table)" stroke="#A7F3D0" stroke-opacity="0.6" stroke-width="1.3"/>
        <!-- Specular reflection & crisp 4-point star glint -->
        <polygon points="52,35 67,35 47,68 43,45" fill="#ECFDF5" fill-opacity="0.42"/>
        <line x1="46" y1="79" x2="73" y2="45" stroke="#D1FAE5" stroke-opacity="0.34" stroke-width="1.3"/>
        <path d="M90 14 L92.2 20.8 L99 23 L92.2 25.2 L90 32 L87.8 25.2 L81 23 L87.8 20.8 Z" fill="#F3D68A"/>
        <path d="M24 91 L25.4 95.6 L30 97 L25.4 98.4 L24 103 L22.6 98.4 L18 97 L22.6 95.6 Z" fill="#C89F48"/>
      `;

    case 'croissant':
      return `
        <defs>
          <linearGradient id="${uid}-cr-main" x1="20" y1="26" x2="102" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F5C97B"/>
            <stop offset="48%" stop-color="#D98A36"/>
            <stop offset="100%" stop-color="#9A5319"/>
          </linearGradient>
          <linearGradient id="${uid}-cr-hi" x1="36" y1="24" x2="80" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FCE4B3"/>
            <stop offset="100%" stop-color="#E49E48"/>
          </linearGradient>
        </defs>
        <!-- Sticker die-cut soft backing -->
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="45" fill="none" stroke="#C89B5B" stroke-opacity="0.35" stroke-width="1.1" stroke-dasharray="3 3"/>
        <!-- Croissant body -->
        <path d="M23 76 C19 64, 24 47, 36 39 C46 32, 74 32, 84 39 C96 47, 101 64, 97 76 C93 84, 83 84, 78 78 C72 71, 67 69, 60 69 C53 69, 48 71, 42 78 C37 84, 27 84, 23 76 Z" fill="url(#${uid}-cr-main)" stroke="#6B3710" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Center butter-laminated roll -->
        <path d="M44 36 C51 28, 69 28, 76 36 C80 48, 78 63, 73 72 C65 69, 55 69, 47 72 C42 63, 40 48, 44 36 Z" fill="url(#${uid}-cr-hi)" stroke="#6B3710" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Side crescent folds -->
        <path d="M35 42 C31 53, 33 65, 39 74" fill="none" stroke="#6B3710" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M85 42 C89 53, 87 65, 81 74" fill="none" stroke="#6B3710" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M27 56 C24 63, 25 71, 29 76" fill="none" stroke="#6B3710" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M93 56 C96 63, 95 71, 91 76" fill="none" stroke="#6B3710" stroke-width="1.9" stroke-linecap="round"/>
        <!-- Flaky glossy highlights -->
        <path d="M51 39 C56 35, 64 35, 69 39" fill="none" stroke="#FFF6E2" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.85"/>
        <path d="M52 50 C57 47, 63 47, 68 50" fill="none" stroke="#FFF6E2" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.65"/>
        <path d="M38 48 C36 53, 37 59, 39 63" fill="none" stroke="#FCE6BE" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.7"/>
      `;

    case 'wheat-sheaf':
      return `
        <defs>
          <linearGradient id="${uid}-wh-grain" x1="30" y1="16" x2="90" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F6DA98"/>
            <stop offset="55%" stop-color="#D29E47"/>
            <stop offset="100%" stop-color="#9A6B23"/>
          </linearGradient>
        </defs>
        <!-- Botanical gold emblem medallion -->
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.92" stroke="#D8C299" stroke-width="2.2"/>
        <!-- Graceful stems -->
        <path d="M36 100 C44 82, 54 62, 65 24" fill="none" stroke="#8F6321" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M46 100 C55 86, 66 72, 82 40" fill="none" stroke="#9B6E29" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Main wheat kernels (left & right of central stem) -->
        <ellipse cx="64" cy="23" rx="4.6" ry="8.5" transform="rotate(14 64 23)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="54" cy="33" rx="4.8" ry="9" transform="rotate(-24 54 33)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="69" cy="37" rx="4.8" ry="9" transform="rotate(34 69 37)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="48" cy="48" rx="5" ry="9.5" transform="rotate(-24 48 48)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="64" cy="52" rx="5" ry="9.5" transform="rotate(34 64 52)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="43" cy="64" rx="5" ry="9.5" transform="rotate(-22 43 64)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="59" cy="68" rx="5" ry="9.5" transform="rotate(34 59 68)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <!-- Secondary delicate stalk kernels -->
        <ellipse cx="83" cy="39" rx="4" ry="7.4" transform="rotate(26 83 39)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <ellipse cx="75" cy="54" rx="4.2" ry="7.8" transform="rotate(42 75 54)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <ellipse cx="70" cy="70" rx="4.2" ry="7.8" transform="rotate(46 70 70)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <!-- Fine golden awns -->
        <path d="M66 15 L69 9 M50 25 L46 18 M75 30 L81 24 M86 32 L92 26" stroke="#B68635" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Ribbon tie -->
        <path d="M37 86 C45 83, 52 85, 57 90" fill="none" stroke="#047857" stroke-width="2.6" stroke-linecap="round"/>
      `;

    case 'sourdough-loaf':
      return `
        <defs>
          <linearGradient id="${uid}-sd-crust" x1="20" y1="30" x2="98" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#E7B374"/>
            <stop offset="52%" stop-color="#B97335"/>
            <stop offset="100%" stop-color="#764118"/>
          </linearGradient>
          <linearGradient id="${uid}-sd-crumb" x1="40" y1="42" x2="78" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFF5DE"/>
            <stop offset="100%" stop-color="#E8C690"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <!-- Soft base shadow -->
        <ellipse cx="60" cy="87" rx="37" ry="6" fill="#5C3618" fill-opacity="0.16"/>
        <!-- Artisan boule dome -->
        <path d="M21 76 C21 48, 37 33, 60 33 C83 33, 99 48, 99 76 C99 83, 91 87, 60 87 C29 87, 21 83, 21 76 Z" fill="url(#${uid}-sd-crust)" stroke="#5E3112" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Flour dusting mist -->
        <ellipse cx="59" cy="46" rx="23" ry="9" fill="#FFF9EC" fill-opacity="0.26"/>
        <!-- Artisanal scoring slashes (ears) -->
        <path d="M39 51 C47 45, 57 44, 66 49 C57 54, 47 56, 39 51 Z" fill="url(#${uid}-sd-crumb)" stroke="#6D3915" stroke-width="1.8"/>
        <path d="M47 64 C57 58, 70 57, 81 62 C70 68, 57 69, 47 64 Z" fill="url(#${uid}-sd-crumb)" stroke="#6D3915" stroke-width="1.8"/>
        <path d="M31 66 C35 62, 41 61, 45 63" fill="none" stroke="#FCE7C4" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
        <!-- Warm oven aroma curls -->
        <path d="M46 25 C44 21, 48 18, 46 14" fill="none" stroke="#B97A42" stroke-width="2" stroke-linecap="round" stroke-opacity="0.72"/>
        <path d="M60 23 C58 18, 62 15, 60 11" fill="none" stroke="#B97A42" stroke-width="2" stroke-linecap="round" stroke-opacity="0.82"/>
        <path d="M74 25 C72 21, 76 18, 74 14" fill="none" stroke="#B97A42" stroke-width="2" stroke-linecap="round" stroke-opacity="0.72"/>
      `;

    case 'coffee-beans':
      return `
        <defs>
          <linearGradient id="${uid}-cb-dark" x1="24" y1="22" x2="94" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8B5A3C"/>
            <stop offset="48%" stop-color="#56321F"/>
            <stop offset="100%" stop-color="#2D170C"/>
          </linearGradient>
          <linearGradient id="${uid}-cb-warm" x1="36" y1="30" x2="98" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#A6714B"/>
            <stop offset="52%" stop-color="#6B3F26"/>
            <stop offset="100%" stop-color="#3B2012"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#D8C4AE" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="45" fill="none" stroke="#7A4C2F" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="3 3"/>
        <!-- Back-left roasted coffee bean -->
        <g transform="translate(46 47) rotate(-28)">
          <ellipse cx="0" cy="0" rx="18" ry="25" fill="url(#${uid}-cb-dark)" stroke="#261209" stroke-width="2.2"/>
          <path d="M0 -23 C-5 -9, 5 9, 0 23" fill="none" stroke="#E8C9A6" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.82"/>
          <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#C5936B" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.52"/>
        </g>
        <!-- Front-right roasted coffee bean -->
        <g transform="translate(73 72) rotate(26)">
          <ellipse cx="0" cy="0" rx="18.5" ry="25.5" fill="url(#${uid}-cb-warm)" stroke="#261209" stroke-width="2.2"/>
          <path d="M0 -23.5 C5 -9, -5 9, 0 23.5" fill="none" stroke="#F0D4B4" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.86"/>
          <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#D7AA82" stroke-width="1.9" stroke-linecap="round" stroke-opacity="0.58"/>
        </g>
        <!-- Tiny emerald botanical leaf accent -->
        <path d="M77 27 C86 24, 92 29, 89 38 C81 40, 75 35, 77 27 Z" fill="#10B981" stroke="#065F46" stroke-width="1.6"/>
        <path d="M78 36 L87 28" stroke="#A7F3D0" stroke-width="1.2" stroke-linecap="round"/>
      `;

    case 'coffee-cup':
      return `
        <defs>
          <linearGradient id="${uid}-cc-cup" x1="28" y1="42" x2="88" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="60%" stop-color="#F1ECE2"/>
            <stop offset="100%" stop-color="#DBD1C1"/>
          </linearGradient>
          <linearGradient id="${uid}-cc-crema" x1="34" y1="44" x2="78" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#9B643D"/>
            <stop offset="100%" stop-color="#532E1A"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#D8C4AE" stroke-width="2.2"/>
        <!-- Graceful rising steam -->
        <path d="M44 37 C41 31, 47 26, 44 19" fill="none" stroke="#9B6C44" stroke-width="2.3" stroke-linecap="round" stroke-opacity="0.85"/>
        <path d="M56 35 C53 28, 59 23, 56 15" fill="none" stroke="#9B6C44" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M68 37 C65 31, 71 26, 68 19" fill="none" stroke="#9B6C44" stroke-width="2.3" stroke-linecap="round" stroke-opacity="0.85"/>
        <!-- Saucer -->
        <ellipse cx="57" cy="89" rx="34" ry="7.5" fill="#E6DDD0" stroke="#4D3525" stroke-width="2.2"/>
        <ellipse cx="57" cy="88" rx="22" ry="3.5" fill="#CFC2AE" fill-opacity="0.55"/>
        <!-- Cup handle -->
        <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#4D3525" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#F8F5EE" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Ceramic cup body -->
        <path d="M31 48 L83 48 L80 73 C78 82, 69 87, 57 87 C45 87, 36 82, 34 73 Z" fill="url(#${uid}-cc-cup)" stroke="#4D3525" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Espresso crema & latte heart -->
        <ellipse cx="57" cy="48" rx="26" ry="6.2" fill="url(#${uid}-cc-crema)" stroke="#4D3525" stroke-width="2.2"/>
        <path d="M57 50.5 C54 47.5, 50 47.5, 52 45.8 C53.5 44.6, 55.8 45.5, 57 47 C58.2 45.5, 60.5 44.6, 62 45.8 C64 47.5, 60 47.5, 57 50.5 Z" fill="#FFF7E8"/>
        <!-- Tiny signature emerald dot on cup rim -->
        <polygon points="57,61 61,66 57,71 53,66" fill="#10B981" stroke="#047857" stroke-width="1.2"/>
      `;
  }
}

export function getStickerStandaloneSvg(
  kind: StickerKind,
  uid = `stk-${kind}`
): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">${getStickerInnerSvg(
    kind,
    uid
  )}</svg>`;
}
