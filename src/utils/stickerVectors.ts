import {
  DecorativeStickerItem,
  StickerKind,
  StickerSlideScope,
} from '../types/story';
import { ZOMOROD_CALLIGRAPHY_PATH_120 } from './zomorodWordmarkPath';

export interface StickerCatalogMeta {
  kind: StickerKind;
  label: string;
  group: 'emerald' | 'coffee' | 'bread';
  groupLabel: string;
  isImageAsset?: boolean;
  defaultSlide: StickerSlideScope;
  defaultX: number;
  defaultY: number;
  defaultScale: number;
  defaultRotation: number;
  defaultOpacity: number;
}

export const STICKER_CATALOG: StickerCatalogMeta[] = [
  // Official Zomorod Brand Emblems
  {
    kind: 'zomorod-logo-1',
    label: 'لوگوی اصلی زمرد',
    group: 'emerald',
    groupLabel: 'لوگو و آرم زمرد',
    isImageAsset: true,
    defaultSlide: 1,
    defaultX: 18,
    defaultY: 19,
    defaultScale: 1.05,
    defaultRotation: 0,
    defaultOpacity: 100,
  },
  {
    kind: 'zomorod-logo-2',
    label: 'وکتور نام زمرد',
    group: 'emerald',
    groupLabel: 'لوگو و آرم زمرد',
    defaultSlide: 1,
    defaultX: 50,
    defaultY: 18,
    defaultScale: 1.15,
    defaultRotation: 0,
    defaultOpacity: 98,
  },
  {
    kind: 'zomorod-gem',
    label: 'زمرد میانی آرم',
    group: 'emerald',
    groupLabel: 'لوگو و آرم زمرد',
    isImageAsset: true,
    defaultSlide: 1,
    defaultX: 83,
    defaultY: 19,
    defaultScale: 0.9,
    defaultRotation: 0,
    defaultOpacity: 100,
  },

  // Café & Specialty Coffee Vector Elements
  {
    kind: 'coffee-cup',
    label: 'فنجان قهوه لاته',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 3,
    defaultX: 17,
    defaultY: 60,
    defaultScale: 0.95,
    defaultRotation: 6,
    defaultOpacity: 95,
  },
  {
    kind: 'coffee-beans',
    label: 'دانه‌های قهوه',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 3,
    defaultX: 83,
    defaultY: 60,
    defaultScale: 0.9,
    defaultRotation: -12,
    defaultOpacity: 92,
  },
  {
    kind: 'espresso-portafilter',
    label: 'پرتافیلتر اسپرسو',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 2,
    defaultX: 84,
    defaultY: 58,
    defaultScale: 0.95,
    defaultRotation: -10,
    defaultOpacity: 94,
  },
  {
    kind: 'moka-pot',
    label: 'موکاپات کلاسیک',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 2,
    defaultX: 16,
    defaultY: 58,
    defaultScale: 0.95,
    defaultRotation: 8,
    defaultOpacity: 94,
  },
  {
    kind: 'iced-coffee',
    label: 'آیس کافی و کلدبرو',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 1,
    defaultX: 83,
    defaultY: 75,
    defaultScale: 0.95,
    defaultRotation: 8,
    defaultOpacity: 95,
  },
  {
    kind: 'matcha-cup',
    label: 'ماچا لاته',
    group: 'coffee',
    groupLabel: 'المان کافه و قهوه',
    defaultSlide: 3,
    defaultX: 17,
    defaultY: 74,
    defaultScale: 0.95,
    defaultRotation: -6,
    defaultOpacity: 95,
  },

  // Artisanal Bakery & Pastry Vector Elements
  {
    kind: 'croissant',
    label: 'کروسان طلایی',
    group: 'bread',
    groupLabel: 'المان نان و شیرینی',
    defaultSlide: 1,
    defaultX: 83,
    defaultY: 75,
    defaultScale: 0.95,
    defaultRotation: 12,
    defaultOpacity: 94,
  },
  {
    kind: 'sourdough-loaf',
    label: 'نان ساوردو دست‌پز',
    group: 'bread',
    groupLabel: 'المان نان و شیرینی',
    defaultSlide: 2,
    defaultX: 16,
    defaultY: 57,
    defaultScale: 0.92,
    defaultRotation: -10,
    defaultOpacity: 92,
  },
  {
    kind: 'wheat-sheaf',
    label: 'خوشه گندم نانوایی',
    group: 'bread',
    groupLabel: 'المان نان و شیرینی',
    defaultSlide: 2,
    defaultX: 85,
    defaultY: 57,
    defaultScale: 0.95,
    defaultRotation: 14,
    defaultOpacity: 90,
  },
  {
    kind: 'cake-slice',
    label: 'برش کیک ویترینی',
    group: 'bread',
    groupLabel: 'المان نان و شیرینی',
    defaultSlide: 1,
    defaultX: 17,
    defaultY: 75,
    defaultScale: 0.95,
    defaultRotation: -8,
    defaultOpacity: 95,
  },
  {
    kind: 'macaron-pair',
    label: 'ماکارون فرانسوی',
    group: 'bread',
    groupLabel: 'المان نان و شیرینی',
    defaultSlide: 3,
    defaultX: 83,
    defaultY: 74,
    defaultScale: 0.92,
    defaultRotation: 10,
    defaultOpacity: 94,
  },
];

const VALID_STICKER_KINDS = new Set<string>(STICKER_CATALOG.map((s) => s.kind));

export function isValidStickerKind(kind: string): kind is StickerKind {
  return VALID_STICKER_KINDS.has(kind);
}

export function getStickerMeta(kind: StickerKind): StickerCatalogMeta {
  return (
    STICKER_CATALOG.find((item) => item.kind === kind) ?? STICKER_CATALOG[0]
  );
}

/**
 * Returns the static asset URL for raster/image-backed brand emblems
 * (Zomorod Logo #1 and extracted center Emerald crystal).
 */
export function getStickerAssetUrl(kind: StickerKind): string | null {
  const base = import.meta.env.BASE_URL;
  if (kind === 'zomorod-logo-1') {
    return `${base}assets/aistudio/1_e6bf0efe.PNG`;
  }
  if (kind === 'zomorod-gem') {
    return `${base}assets/zomorod-gem.png`;
  }
  return null;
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

/**
 * Fresh stories start clean with no forced stickers until the user enables them.
 */
export function createDefaultStickers(): DecorativeStickerItem[] {
  return [];
}

export function isStickerVisibleOnSlide(
  sticker: DecorativeStickerItem,
  slideNumber: 1 | 2 | 3
): boolean {
  if (!sticker.enabled || !isValidStickerKind(sticker.kind)) return false;
  return sticker.slides === 'all' || sticker.slides === slideNumber;
}

/**
 * Pure vector inner markup (120x120 coordinate space) for vector stickers.
 * For image-backed brand stickers (zomorod-logo-1 / zomorod-gem), an optional
 * embedded data URL can be provided for standalone SVG export.
 */
export function getStickerInnerSvg(
  kind: StickerKind,
  uid: string,
  embeddedImageHref?: string
): string {
  switch (kind) {
    case 'zomorod-logo-1':
      if (embeddedImageHref) {
        return `
          <defs>
            <clipPath id="${uid}-zl1-clip">
              <rect x="6" y="6" width="108" height="108" rx="22" />
            </clipPath>
          </defs>
          <rect x="4" y="4" width="112" height="112" rx="24" fill="#023A1E" stroke="#E0B660" stroke-width="2.4" />
          <image href="${embeddedImageHref}" x="6" y="6" width="108" height="108" preserveAspectRatio="xMidYMid slice" clip-path="url(#${uid}-zl1-clip)" />
        `;
      }
      return `
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#023A1E" stroke="#E0B660" stroke-width="2.4" />
        <text x="60" y="66" text-anchor="middle" fill="#F2CE7A" font-family="Vazirmatn, serif" font-size="18" font-weight="800">ZOMOROD</text>
      `;

    case 'zomorod-logo-2':
      return `
        <defs>
          <linearGradient id="${uid}-zm-gold" x1="10" y1="22" x2="110" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#D1984E"/>
            <stop offset="32%" stop-color="#F6DE9B"/>
            <stop offset="58%" stop-color="#E5B965"/>
            <stop offset="100%" stop-color="#B87E37"/>
          </linearGradient>
        </defs>
        <path fill-rule="evenodd" fill="url(#${uid}-zm-gold)" stroke="#6B461A" stroke-opacity="0.22" stroke-width="0.6" d="${ZOMOROD_CALLIGRAPHY_PATH_120}" />
        <g transform="translate(0, 86)">
          <line x1="16" y1="0" x2="36" y2="0" stroke="url(#${uid}-zm-gold)" stroke-width="1.1" />
          <path d="M9,0 L14,-3 L17,0 L14,3 Z" fill="url(#${uid}-zm-gold)" />
          <line x1="84" y1="0" x2="104" y2="0" stroke="url(#${uid}-zm-gold)" stroke-width="1.1" />
          <path d="M111,0 L106,-3 L103,0 L106,3 Z" fill="url(#${uid}-zm-gold)" />
          <text x="60" y="3" text-anchor="middle" fill="url(#${uid}-zm-gold)" font-family="Vazirmatn, Georgia, serif" font-size="7.4" font-weight="700" letter-spacing="0.4">Café &amp; Bakery</text>
        </g>
      `;

    case 'zomorod-gem':
      if (embeddedImageHref) {
        return `<image href="${embeddedImageHref}" x="8" y="8" width="104" height="104" preserveAspectRatio="xMidYMid meet" />`;
      }
      return `
        <polygon points="60,8 96,34 102,66 84,102 60,112 36,102 18,66 24,34" fill="#0B8B46" stroke="#34D399" stroke-width="2" />
      `;

    case 'espresso-portafilter':
      return `
        <defs>
          <linearGradient id="${uid}-pf-metal" x1="22" y1="22" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#ECEFF1"/>
            <stop offset="50%" stop-color="#B0BEC5"/>
            <stop offset="100%" stop-color="#607D8B"/>
          </linearGradient>
          <linearGradient id="${uid}-pf-wood" x1="56" y1="54" x2="102" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#A16538"/>
            <stop offset="55%" stop-color="#6D3F1E"/>
            <stop offset="100%" stop-color="#3E210D"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="45" fill="none" stroke="#8B5A3C" stroke-opacity="0.28" stroke-width="1.1" stroke-dasharray="3 3"/>
        <g transform="rotate(-16 60 60)">
          <!-- Portafilter handle -->
          <path d="M66 56 L99 66 C103 67.5, 103 75.5, 98 76.5 L64 68 Z" fill="url(#${uid}-pf-wood)" stroke="#331B0B" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="61" y="55" width="9" height="14" rx="2" transform="rotate(14 65 62)" fill="url(#${uid}-pf-metal)" stroke="#37474F" stroke-width="1.8"/>
          <!-- Basket head -->
          <path d="M22 46 L64 46 L60 69 C58 75, 51 79, 43 79 C35 79, 28 75, 26 69 Z" fill="url(#${uid}-pf-metal)" stroke="#37474F" stroke-width="2.3" stroke-linejoin="round"/>
          <!-- Rim & tamped coffee bed -->
          <ellipse cx="43" cy="46" rx="21" ry="5.5" fill="#5D361E" stroke="#37474F" stroke-width="2.1"/>
          <ellipse cx="43" cy="45.5" rx="16" ry="3.2" fill="#8B5734"/>
          <!-- Double spout -->
          <path d="M40 79 L40 87 C40 90, 34 91, 32 89" fill="none" stroke="#37474F" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M46 79 L46 87 C46 90, 52 91, 54 89" fill="none" stroke="#37474F" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Crema drop -->
          <path d="M43 93 C45 96, 46 99, 43 101 C40 99, 41 96, 43 93 Z" fill="#8D4E24"/>
        </g>
      `;

    case 'moka-pot':
      return `
        <defs>
          <linearGradient id="${uid}-mk-body" x1="30" y1="22" x2="90" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F5F7F8"/>
            <stop offset="45%" stop-color="#CFD8DC"/>
            <stop offset="100%" stop-color="#78909C"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <!-- Lid knob -->
        <rect x="54" y="19" width="12" height="6" rx="2.5" fill="#263238"/>
        <!-- Lid -->
        <path d="M38 34 L60 25 L82 34 Z" fill="url(#${uid}-mk-body)" stroke="#37474F" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Ergonomic dark handle -->
        <path d="M80 39 C95 39, 97 58, 86 67 L78 65 C86 58, 86 46, 78 46 Z" fill="#263238" stroke="#1A2226" stroke-width="1.6"/>
        <!-- Pour spout -->
        <path d="M38 35 L28 38 L37 46 Z" fill="#CFD8DC" stroke="#37474F" stroke-width="2" stroke-linejoin="round"/>
        <!-- Upper chamber -->
        <path d="M37 35 L81 35 L74 63 L44 63 Z" fill="url(#${uid}-mk-body)" stroke="#37474F" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="52" y1="35" x2="54" y2="63" stroke="#546E7A" stroke-width="1.5"/>
        <line x1="66" y1="35" x2="64" y2="63" stroke="#546E7A" stroke-width="1.5"/>
        <!-- Waist band -->
        <rect x="42" y="62" width="34" height="6" rx="2" fill="#174C3C" stroke="#263238" stroke-width="1.8"/>
        <!-- Lower boiler -->
        <path d="M44 68 L74 68 L83 96 L35 96 Z" fill="url(#${uid}-mk-body)" stroke="#37474F" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="54" y1="68" x2="50" y2="96" stroke="#546E7A" stroke-width="1.5"/>
        <line x1="64" y1="68" x2="68" y2="96" stroke="#546E7A" stroke-width="1.5"/>
        <!-- Safety valve -->
        <circle cx="71" cy="79" r="2.6" fill="#C89F48" stroke="#5D4037" stroke-width="1"/>
      `;

    case 'iced-coffee':
      return `
        <defs>
          <linearGradient id="${uid}-ic-drink" x1="38" y1="44" x2="82" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#7B4828"/>
            <stop offset="48%" stop-color="#C68B59"/>
            <stop offset="100%" stop-color="#F5DFC2"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <!-- Emerald reusable straw -->
        <path d="M64 16 L59 54" stroke="#174C3C" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M64 16 L71 13" stroke="#174C3C" stroke-width="4.2" stroke-linecap="round"/>
        <!-- Dome lid -->
        <path d="M35 42 C35 28, 85 28, 85 42 Z" fill="#FFFFFF" fill-opacity="0.82" stroke="#5D4037" stroke-width="2.1"/>
        <!-- Cup rim -->
        <rect x="33" y="40" width="54" height="6" rx="3" fill="#FAF6F0" stroke="#5D4037" stroke-width="2"/>
        <!-- Transparent cup with layered cold brew & milk -->
        <path d="M37 46 L83 46 L76 96 C75.5 99, 73 101, 70 101 L50 101 C47 101, 44.5 99, 44 96 Z" fill="url(#${uid}-ic-drink)" stroke="#5D4037" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Ice cubes -->
        <rect x="44" y="54" width="12" height="12" rx="2.5" transform="rotate(-12 50 60)" fill="#FFFFFF" fill-opacity="0.58" stroke="#FFFFFF" stroke-width="1.2"/>
        <rect x="61" y="57" width="12" height="12" rx="2.5" transform="rotate(14 67 63)" fill="#FFFFFF" fill-opacity="0.52" stroke="#FFFFFF" stroke-width="1.2"/>
        <rect x="52" y="72" width="11" height="11" rx="2.5" transform="rotate(-8 57 77)" fill="#FFFFFF" fill-opacity="0.45" stroke="#FFFFFF" stroke-width="1.1"/>
        <!-- Milk swirl wave -->
        <path d="M40 76 C48 70, 56 82, 65 76 C71 72, 76 74, 79 76" fill="none" stroke="#FFF8EE" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.85"/>
      `;

    case 'matcha-cup':
      return `
        <defs>
          <linearGradient id="${uid}-mt-tea" x1="34" y1="45" x2="82" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#84B85B"/>
            <stop offset="100%" stop-color="#4A7A2C"/>
          </linearGradient>
          <linearGradient id="${uid}-mt-bowl" x1="28" y1="46" x2="88" y2="92" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#E7DEC9"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#D5DFC8" stroke-width="2.2"/>
        <!-- Rising botanical steam -->
        <path d="M47 36 C45 30, 50 26, 48 20" fill="none" stroke="#6B8E4E" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.82"/>
        <path d="M60 33 C58 27, 63 22, 61 16" fill="none" stroke="#6B8E4E" stroke-width="2.3" stroke-linecap="round" stroke-opacity="0.9"/>
        <path d="M73 36 C71 30, 76 26, 74 20" fill="none" stroke="#6B8E4E" stroke-width="2.2" stroke-linecap="round" stroke-opacity="0.82"/>
        <!-- Ceramic chawan cup -->
        <path d="M29 50 L91 50 L87 77 C85 87, 74 93, 60 93 C46 93, 35 87, 33 77 Z" fill="url(#${uid}-mt-bowl)" stroke="#3D5229" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="46" y="92" width="28" height="5" rx="2" fill="#D5C8AF" stroke="#3D5229" stroke-width="1.8"/>
        <!-- Matcha surface & latte leaf -->
        <ellipse cx="60" cy="50" rx="31" ry="7.2" fill="url(#${uid}-mt-tea)" stroke="#3D5229" stroke-width="2.1"/>
        <path d="M60 53 C55 51, 54 47.5, 60 46 C66 47.5, 65 51, 60 53 Z" fill="#F4FBE8" fill-opacity="0.9"/>
        <!-- Green tea leaf badge on bowl -->
        <path d="M54 73 C58 65, 67 64, 69 71 C64 78, 56 78, 54 73 Z" fill="#5D8F3B" stroke="#2D4A19" stroke-width="1.5"/>
        <path d="M56 73 L66 68" stroke="#E6F4D7" stroke-width="1.2" stroke-linecap="round"/>
      `;

    case 'cake-slice':
      return `
        <defs>
          <linearGradient id="${uid}-ck-sponge" x1="26" y1="48" x2="94" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F6D794"/>
            <stop offset="100%" stop-color="#D9A354"/>
          </linearGradient>
          <linearGradient id="${uid}-ck-cream" x1="24" y1="36" x2="96" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFDF8"/>
            <stop offset="100%" stop-color="#EFE4D2"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <!-- Plate base -->
        <ellipse cx="60" cy="91" rx="38" ry="6.5" fill="#E8DFD1" stroke="#6B4423" stroke-width="2"/>
        <!-- Cake slice body -->
        <path d="M26 56 L92 48 L92 86 L26 86 Z" fill="url(#${uid}-ck-sponge)" stroke="#6B4423" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Cream & berry jam filling bands -->
        <path d="M26 67 L92 62 L92 69 L26 73 Z" fill="#FFFDF8"/>
        <path d="M26 73 L92 69 L92 73 L26 77 Z" fill="#C44569"/>
        <!-- Top frosting triangle -->
        <path d="M26 56 L66 36 L92 48 L26 56 Z" fill="url(#${uid}-ck-cream)" stroke="#6B4423" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Pistachio drizzle dots -->
        <circle cx="48" cy="49" r="2.2" fill="#6E9A44"/>
        <circle cx="59" cy="46" r="2" fill="#6E9A44"/>
        <circle cx="72" cy="45" r="2.1" fill="#6E9A44"/>
        <!-- Fresh raspberry crown -->
        <circle cx="64" cy="33" r="8.5" fill="#C43B5E" stroke="#7A1D35" stroke-width="2"/>
        <circle cx="61" cy="30" r="2.2" fill="#F8A5B8" fill-opacity="0.75"/>
        <path d="M68 25 C73 21, 78 23, 75 29 C71 30, 68 28, 68 25 Z" fill="#2E7D32" stroke="#1B5E20" stroke-width="1.3"/>
      `;

    case 'macaron-pair':
      return `
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <!-- Back pistachio macaron -->
        <g transform="translate(46 49) rotate(-14)">
          <rect x="-24" y="-12" width="48" height="11" rx="5.5" fill="#9CC47E" stroke="#4D6E35" stroke-width="2"/>
          <rect x="-22" y="-2" width="44" height="5" rx="2" fill="#FFF9EC" stroke="#4D6E35" stroke-width="1.4"/>
          <rect x="-24" y="2" width="48" height="10" rx="5" fill="#8BB66C" stroke="#4D6E35" stroke-width="2"/>
        </g>
        <!-- Front rose-gold / caramel macaron -->
        <g transform="translate(69 72) rotate(10)">
          <rect x="-25" y="-13" width="50" height="11.5" rx="5.8" fill="#E8B88A" stroke="#7A4A24" stroke-width="2"/>
          <rect x="-23" y="-2" width="46" height="5.2" rx="2" fill="#FFF8EE" stroke="#7A4A24" stroke-width="1.4"/>
          <rect x="-25" y="2.5" width="50" height="10.5" rx="5.2" fill="#D99F6B" stroke="#7A4A24" stroke-width="2"/>
          <path d="M-13 -8 C-5 -10, 5 -10, 13 -8" fill="none" stroke="#FFF4E4" stroke-width="1.8" stroke-linecap="round"/>
        </g>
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
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.94" stroke="#DEC9A8" stroke-width="2.2"/>
        <circle cx="60" cy="60" r="45" fill="none" stroke="#C89B5B" stroke-opacity="0.35" stroke-width="1.1" stroke-dasharray="3 3"/>
        <path d="M23 76 C19 64, 24 47, 36 39 C46 32, 74 32, 84 39 C96 47, 101 64, 97 76 C93 84, 83 84, 78 78 C72 71, 67 69, 60 69 C53 69, 48 71, 42 78 C37 84, 27 84, 23 76 Z" fill="url(#${uid}-cr-main)" stroke="#6B3710" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M44 36 C51 28, 69 28, 76 36 C80 48, 78 63, 73 72 C65 69, 55 69, 47 72 C42 63, 40 48, 44 36 Z" fill="url(#${uid}-cr-hi)" stroke="#6B3710" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M35 42 C31 53, 33 65, 39 74" fill="none" stroke="#6B3710" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M85 42 C89 53, 87 65, 81 74" fill="none" stroke="#6B3710" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M27 56 C24 63, 25 71, 29 76" fill="none" stroke="#6B3710" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M93 56 C96 63, 95 71, 91 76" fill="none" stroke="#6B3710" stroke-width="1.9" stroke-linecap="round"/>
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
        <circle cx="60" cy="60" r="51" fill="#FFFDF8" fill-opacity="0.92" stroke="#D8C299" stroke-width="2.2"/>
        <path d="M36 100 C44 82, 54 62, 65 24" fill="none" stroke="#8F6321" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M46 100 C55 86, 66 72, 82 40" fill="none" stroke="#9B6E29" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="64" cy="23" rx="4.6" ry="8.5" transform="rotate(14 64 23)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="54" cy="33" rx="4.8" ry="9" transform="rotate(-24 54 33)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="69" cy="37" rx="4.8" ry="9" transform="rotate(34 69 37)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="48" cy="48" rx="5" ry="9.5" transform="rotate(-24 48 48)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="64" cy="52" rx="5" ry="9.5" transform="rotate(34 64 52)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="43" cy="64" rx="5" ry="9.5" transform="rotate(-22 43 64)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="59" cy="68" rx="5" ry="9.5" transform="rotate(34 59 68)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.5"/>
        <ellipse cx="83" cy="39" rx="4" ry="7.4" transform="rotate(26 83 39)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <ellipse cx="75" cy="54" rx="4.2" ry="7.8" transform="rotate(42 75 54)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <ellipse cx="70" cy="70" rx="4.2" ry="7.8" transform="rotate(46 70 70)" fill="url(#${uid}-wh-grain)" stroke="#754D14" stroke-width="1.4"/>
        <path d="M66 15 L69 9 M50 25 L46 18 M75 30 L81 24 M86 32 L92 26" stroke="#B68635" stroke-width="1.4" stroke-linecap="round"/>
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
        <ellipse cx="60" cy="87" rx="37" ry="6" fill="#5C3618" fill-opacity="0.16"/>
        <path d="M21 76 C21 48, 37 33, 60 33 C83 33, 99 48, 99 76 C99 83, 91 87, 60 87 C29 87, 21 83, 21 76 Z" fill="url(#${uid}-sd-crust)" stroke="#5E3112" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="59" cy="46" rx="23" ry="9" fill="#FFF9EC" fill-opacity="0.26"/>
        <path d="M39 51 C47 45, 57 44, 66 49 C57 54, 47 56, 39 51 Z" fill="url(#${uid}-sd-crumb)" stroke="#6D3915" stroke-width="1.8"/>
        <path d="M47 64 C57 58, 70 57, 81 62 C70 68, 57 69, 47 64 Z" fill="url(#${uid}-sd-crumb)" stroke="#6D3915" stroke-width="1.8"/>
        <path d="M31 66 C35 62, 41 61, 45 63" fill="none" stroke="#FCE7C4" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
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
        <g transform="translate(46 47) rotate(-28)">
          <ellipse cx="0" cy="0" rx="18" ry="25" fill="url(#${uid}-cb-dark)" stroke="#261209" stroke-width="2.2"/>
          <path d="M0 -23 C-5 -9, 5 9, 0 23" fill="none" stroke="#E8C9A6" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.82"/>
          <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#C5936B" stroke-width="1.8" stroke-linecap="round" stroke-opacity="0.52"/>
        </g>
        <g transform="translate(73 72) rotate(26)">
          <ellipse cx="0" cy="0" rx="18.5" ry="25.5" fill="url(#${uid}-cb-warm)" stroke="#261209" stroke-width="2.2"/>
          <path d="M0 -23.5 C5 -9, -5 9, 0 23.5" fill="none" stroke="#F0D4B4" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.86"/>
          <path d="M-9 -12 C-12 -5, -12 4, -8 11" fill="none" stroke="#D7AA82" stroke-width="1.9" stroke-linecap="round" stroke-opacity="0.58"/>
        </g>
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
        <path d="M44 37 C41 31, 47 26, 44 19" fill="none" stroke="#9B6C44" stroke-width="2.3" stroke-linecap="round" stroke-opacity="0.85"/>
        <path d="M56 35 C53 28, 59 23, 56 15" fill="none" stroke="#9B6C44" stroke-width="2.4" stroke-linecap="round" stroke-opacity="0.92"/>
        <path d="M68 37 C65 31, 71 26, 68 19" fill="none" stroke="#9B6C44" stroke-width="2.3" stroke-linecap="round" stroke-opacity="0.85"/>
        <ellipse cx="57" cy="89" rx="34" ry="7.5" fill="#E6DDD0" stroke="#4D3525" stroke-width="2.2"/>
        <ellipse cx="57" cy="88" rx="22" ry="3.5" fill="#CFC2AE" fill-opacity="0.55"/>
        <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#4D3525" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M81 53 C94 53, 95 72, 79 73" fill="none" stroke="#F8F5EE" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M31 48 L83 48 L80 73 C78 82, 69 87, 57 87 C45 87, 36 82, 34 73 Z" fill="url(#${uid}-cc-cup)" stroke="#4D3525" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="57" cy="48" rx="26" ry="6.2" fill="url(#${uid}-cc-crema)" stroke="#4D3525" stroke-width="2.2"/>
        <path d="M57 50.5 C54 47.5, 50 47.5, 52 45.8 C53.5 44.6, 55.8 45.5, 57 47 C58.2 45.5, 60.5 44.6, 62 45.8 C64 47.5, 60 47.5, 57 50.5 Z" fill="#FFF7E8"/>
        <polygon points="57,61 61,66 57,71 53,66" fill="#10B981" stroke="#047857" stroke-width="1.2"/>
      `;
  }
}

export function getStickerStandaloneSvg(
  kind: StickerKind,
  uid = `stk-${kind}`,
  embeddedImageHref?: string
): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="240" height="240">${getStickerInnerSvg(
    kind,
    uid,
    embeddedImageHref
  )}</svg>`;
}
