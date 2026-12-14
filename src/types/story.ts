export type ProductCategory = 'bread' | 'cake' | 'hot-drink' | 'cold-drink';

export type ColorMood = 'contrast' | 'soft' | 'deep';

export type VisualStyle = 'editorial' | 'bold' | 'minimal';

export interface ProductSpec {
  id: string;
  label: string;
  value: string;
}

export interface StoryProduct {
  category: ProductCategory;
  name: string;
  subtitle: string;
  freshnessNote: string;
  imageUrl: string;
  imageZoom: number; // 1 to 1.6
  imageOffsetY: number; // -30 to 30 (%)
  price: string; // digits string e.g. "185000"
  originalPrice: string; // optional digits string e.g. "220000"
  unitLabel: string; // e.g. "هر قرص ۵۰۰ گرمی"
  priceNote: string; // optional note below price (empty by default)
  showSpecs: boolean; // optional specs toggle on slide 2 (false by default for clean look)
  specs: ProductSpec[];
  buyUrl: string;
  linkStickerLabel: string; // e.g. "سفارش آنلاین"
  ctaHeadline: string;
  ctaSubtext: string;
  showQrCode: boolean; // optional QR toggle on slide 3 (false by default)
  shopName: string;
  shopHandle: string;
  deliveryNote: string;
  colorMood: ColorMood;
  visualStyle: VisualStyle;
  autoColorMatch: boolean;
  selectedColorHex: string;
  secondaryColorHex: string;
}

export interface ExtractedPalette {
  dominant: string;
  secondary: string;
  swatches: string[];
}

export interface ComputedSlideTheme {
  bgStart: string;
  bgEnd: string;
  surface: string;
  surfaceStrong: string;
  border: string;
  frameBorder: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentText: string;
  isDark: boolean;
}

export interface ComputedStoryPalette {
  slide1: ComputedSlideTheme;
  slide2: ComputedSlideTheme;
  slide3: ComputedSlideTheme;
}

export interface CategoryPreset {
  id: string;
  category: ProductCategory;
  categoryTitle: string;
  shortLabel: string;
  data: Omit<StoryProduct, 'shopName' | 'shopHandle' | 'deliveryNote'>;
}

export interface BakerySuggestion {
  id: string;
  category: ProductCategory;
  title: string;
  bestTime: string;
  slide1Tip: string;
  slide2Tip: string;
  slide3Tip: string;
  presetId: string;
}
