export type BuiltInCategory = 'bread' | 'cake' | 'hot-drink' | 'cold-drink';
export type ProductCategory = string;

export interface CustomCategory {
  id: string;
  label: string;
  isCustom?: boolean;
}

export type ColorMood = 'contrast' | 'soft' | 'deep';

export type VisualStyle = 'editorial' | 'bold' | 'minimal';

export interface SlideImageTransform {
  zoom: number; // 1 to 2.0
  offsetX: number; // -40 to 40 (%)
  offsetY: number; // -40 to 40 (%)
  brightness: number; // 70 to 135 (%)
  contrast: number; // 75 to 135 (%)
  radius: number; // 0 to 36 (px visual scale)
}

export type SlideTransformMap = Record<1 | 2 | 3, SlideImageTransform>;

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
  slideTransforms: SlideTransformMap;
  price: string; // clean English digits string e.g. "165000"
  originalPrice: string; // optional clean English digits string
  unitLabel: string;
  priceNote: string;
  showSpecs: boolean;
  specs: ProductSpec[];
  buyUrl: string;
  linkStickerLabel: string;
  ctaHeadline: string;
  ctaSubtext: string;
  showQrCode: boolean;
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
  presetId?: string;
  isCustom?: boolean;
  customProduct?: {
    name: string;
    price: string;
    originalPrice?: string;
    unitLabel?: string;
    ctaHeadline?: string;
    ctaSubtext?: string;
    imageUrl?: string;
  };
}

export interface LayerVisibilityConfig {
  background: boolean;
  frame: boolean;
  photo: boolean;
  text: boolean;
  priceOrButton: boolean;
}
