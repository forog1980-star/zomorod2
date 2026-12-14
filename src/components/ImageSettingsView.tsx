import React, { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  Download,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Sliders,
  Upload,
  X,
} from 'lucide-react';
import {
  ColorMood,
  ComputedStoryPalette,
  DecorativeStickerItem,
  ExtractedPalette,
  GradientType,
  SlideGradientConfig,
  SlideImageTransform,
  StickerKind,
  StickerSlideScope,
  StoryProduct,
} from '../types/story';
import { DEFAULT_SLIDE_TRANSFORM } from '../data/presets';
import {
  DEFAULT_SLIDE_GRADIENT,
  buildCssGradient,
  getSlideTheme,
  mixHexColors,
} from '../utils/colorExtractor';
import { toPersianDigits } from '../utils/persian';
import {
  STICKER_CATALOG,
  createStickerFromKind,
  getStickerMeta,
} from '../utils/stickerVectors';
import { EmeraldGem } from './EmeraldGem';
import { StickerGraphic } from './DecorativeStickers';
import { ResponsiveSlideFrame } from './ResponsiveSlideFrame';

interface GradientPresetRecipe {
  id: string;
  label: string;
  type: GradientType;
  angle: number;
  startColor: string;
  midColor: string;
  useMidColor: boolean;
  endColor: string;
  midpoint: number;
}

const GRADIENT_RECIPES: GradientPresetRecipe[] = [
  {
    id: 'emerald-royal',
    label: 'زمرد سلطنتی',
    type: 'linear',
    angle: 145,
    startColor: '#0F766E',
    midColor: '#065F46',
    useMidColor: true,
    endColor: '#022C22',
    midpoint: 52,
  },
  {
    id: 'espresso-caramel',
    label: 'اسپرسو و کارامل',
    type: 'linear',
    angle: 160,
    startColor: '#8B552B',
    midColor: '#563018',
    useMidColor: true,
    endColor: '#261309',
    midpoint: 48,
  },
  {
    id: 'vanilla-gold',
    label: 'کرم وانیلی',
    type: 'linear',
    angle: 150,
    startColor: '#FFFDF7',
    midColor: '#F3E5CE',
    useMidColor: true,
    endColor: '#DFC59B',
    midpoint: 55,
  },
  {
    id: 'matcha-pistachio',
    label: 'ماچا و پسته',
    type: 'linear',
    angle: 135,
    startColor: '#6E8F52',
    midColor: '#486834',
    useMidColor: true,
    endColor: '#233819',
    midpoint: 50,
  },
  {
    id: 'berry-velvet',
    label: 'تمشک مخملی',
    type: 'radial',
    angle: 155,
    startColor: '#A84B64',
    midColor: '#72293E',
    useMidColor: true,
    endColor: '#3A111D',
    midpoint: 50,
  },
  {
    id: 'pearl-white',
    label: 'سفید مرواریدی',
    type: 'linear',
    angle: 180,
    startColor: '#FFFFFF',
    midColor: '#F7F4EE',
    useMidColor: false,
    endColor: '#EAE3D6',
    midpoint: 55,
  },
];

interface ImageSettingsViewProps {
  product: StoryProduct;
  onChange: (updater: (prev: StoryProduct) => StoryProduct) => void;
  palette: ComputedStoryPalette;
  extractedPalette: ExtractedPalette;
  isExtractingColor: boolean;
  onImageFileSelected: (file: File) => void;
  onReExtractColor: () => void;
  onBackToStory: () => void;
  onDownloadSlide: (slideNum: 1 | 2 | 3) => void;
  downloadingTarget: null | 'all' | 1 | 2 | 3;
}

export const ImageSettingsView: React.FC<ImageSettingsViewProps> = ({
  product,
  onChange,
  palette,
  extractedPalette,
  isExtractingColor,
  onImageFileSelected,
  onReExtractColor,
  onBackToStory,
  onDownloadSlide,
  downloadingTarget,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [framingSlide, setFramingSlide] = useState<1 | 2 | 3>(1);
  const [gradientSlide, setGradientSlide] = useState<1 | 2 | 3>(1);
  const [previewMode, setPreviewMode] = useState<1 | 2 | 3 | 'all'>(1);
  const [selectedStickerKind, setSelectedStickerKind] =
    useState<StickerKind>('emerald-stone');

  const updateField = <K extends keyof StoryProduct>(
    field: K,
    value: StoryProduct[K]
  ) => {
    onChange((prev) => ({ ...prev, [field]: value }));
  };

  const updateSlideTransform = (
    slideNum: 1 | 2 | 3,
    patch: Partial<SlideImageTransform>
  ) => {
    onChange((prev) => ({
      ...prev,
      slideTransforms: {
        ...prev.slideTransforms,
        [slideNum]: {
          ...(prev.slideTransforms?.[slideNum] ?? DEFAULT_SLIDE_TRANSFORM),
          ...patch,
        },
      },
    }));
  };

  const resetSlideTransform = (slideNum: 1 | 2 | 3) => {
    updateSlideTransform(slideNum, { ...DEFAULT_SLIDE_TRANSFORM });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageFileSelected(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageFileSelected(file);
    }
  };

  const stickers = product.stickers ?? [];

  const handleToggleStickerKind = (kind: StickerKind) => {
    const existing = stickers.find((s) => s.kind === kind);
    if (existing && existing.enabled) {
      if (selectedStickerKind === kind) {
        onChange((prev) => ({
          ...prev,
          stickers: (prev.stickers ?? []).map((s) =>
            s.kind === kind ? { ...s, enabled: false } : s
          ),
        }));
      } else {
        setSelectedStickerKind(kind);
      }
      return;
    }

    if (existing) {
      onChange((prev) => ({
        ...prev,
        stickers: (prev.stickers ?? []).map((s) =>
          s.kind === kind ? { ...s, enabled: true } : s
        ),
      }));
    } else {
      onChange((prev) => ({
        ...prev,
        stickers: [...(prev.stickers ?? []), createStickerFromKind(kind)],
      }));
    }
    setSelectedStickerKind(kind);
  };

  const handleUpdateSticker = (
    kind: StickerKind,
    patch: Partial<DecorativeStickerItem>
  ) => {
    onChange((prev) => ({
      ...prev,
      stickers: (prev.stickers ?? []).map((s) =>
        s.kind === kind ? { ...s, ...patch } : s
      ),
    }));
  };

  const handleClearAllStickers = () => {
    onChange((prev) => ({
      ...prev,
      stickers: (prev.stickers ?? []).map((s) => ({ ...s, enabled: false })),
    }));
  };

  const activeStickerCount = stickers.filter((s) => s.enabled).length;
  const selectedSticker =
    stickers.find((s) => s.kind === selectedStickerKind && s.enabled) ??
    stickers.find((s) => s.enabled) ??
    null;

  const currentTransform =
    product.slideTransforms?.[framingSlide] ?? DEFAULT_SLIDE_TRANSFORM;

  const moods: Array<{ id: ColorMood; label: string }> = [
    { id: 'contrast', label: 'متنوع و متضاد' },
    { id: 'soft', label: 'روشن و تیره' },
    { id: 'deep', label: 'کافه‌ای عمیق' },
  ];

  const handleSelectFramingSlide = (slideNum: 1 | 2 | 3) => {
    setFramingSlide(slideNum);
    if (previewMode !== 'all') {
      setPreviewMode(slideNum);
    }
  };

  const handleSelectGradientSlide = (slideNum: 1 | 2 | 3) => {
    setGradientSlide(slideNum);
    if (previewMode !== 'all') {
      setPreviewMode(slideNum);
    }
  };

  const currentSlideTheme = getSlideTheme(palette, gradientSlide);
  const currentGradient: SlideGradientConfig =
    product.slideGradients?.[gradientSlide] ?? DEFAULT_SLIDE_GRADIENT;

  const updateSlideGradient = (
    slideNum: 1 | 2 | 3,
    patch: Partial<SlideGradientConfig>
  ) => {
    onChange((prev) => {
      const existing = prev.slideGradients?.[slideNum] ?? DEFAULT_SLIDE_GRADIENT;
      const baseTheme = getSlideTheme(palette, slideNum);
      const seededBase: SlideGradientConfig = existing.enabled
        ? existing
        : {
            ...existing,
            startColor: baseTheme.bgStart,
            midColor:
              baseTheme.bgMid ??
              mixHexColors(baseTheme.bgStart, baseTheme.bgEnd, 0.5),
            endColor: baseTheme.bgEnd,
            angle: baseTheme.gradientAngle,
            type: baseTheme.gradientType,
            midpoint: baseTheme.gradientMidpoint,
            softGlow: baseTheme.softGlow,
          };

      return {
        ...prev,
        slideGradients: {
          1: prev.slideGradients?.[1] ?? { ...DEFAULT_SLIDE_GRADIENT },
          2: prev.slideGradients?.[2] ?? { ...DEFAULT_SLIDE_GRADIENT },
          3: prev.slideGradients?.[3] ?? { ...DEFAULT_SLIDE_GRADIENT },
          [slideNum]: {
            ...seededBase,
            ...patch,
          },
        },
      };
    });
  };

  const applyCurrentGradientToAll = () => {
    const activeTheme = getSlideTheme(palette, gradientSlide);
    const snapshot: SlideGradientConfig = {
      ...currentGradient,
      enabled: true,
      startColor: currentGradient.enabled
        ? currentGradient.startColor
        : activeTheme.bgStart,
      midColor: currentGradient.enabled
        ? currentGradient.midColor
        : activeTheme.bgMid ??
          mixHexColors(activeTheme.bgStart, activeTheme.bgEnd, 0.5),
      endColor: currentGradient.enabled
        ? currentGradient.endColor
        : activeTheme.bgEnd,
    };
    onChange((prev) => ({
      ...prev,
      slideGradients: {
        1: { ...snapshot },
        2: { ...snapshot },
        3: { ...snapshot },
      },
    }));
  };

  const resetSlideGradientToAuto = (slideNum: 1 | 2 | 3) => {
    onChange((prev) => ({
      ...prev,
      slideGradients: {
        1: prev.slideGradients?.[1] ?? { ...DEFAULT_SLIDE_GRADIENT },
        2: prev.slideGradients?.[2] ?? { ...DEFAULT_SLIDE_GRADIENT },
        3: prev.slideGradients?.[3] ?? { ...DEFAULT_SLIDE_GRADIENT },
        [slideNum]: { ...DEFAULT_SLIDE_GRADIENT, enabled: false },
      },
    }));
  };

  const applyGradientRecipe = (recipe: GradientPresetRecipe) => {
    updateSlideGradient(gradientSlide, {
      enabled: true,
      type: recipe.type,
      angle: recipe.angle,
      startColor: recipe.startColor,
      midColor: recipe.midColor,
      useMidColor: recipe.useMidColor,
      endColor: recipe.endColor,
      midpoint: recipe.midpoint,
    });
  };

  const swapGradientColors = () => {
    const start = currentGradient.enabled
      ? currentGradient.startColor
      : currentSlideTheme.bgStart;
    const end = currentGradient.enabled
      ? currentGradient.endColor
      : currentSlideTheme.bgEnd;
    updateSlideGradient(gradientSlide, {
      enabled: true,
      startColor: end,
      endColor: start,
    });
  };

  return (
    <div className="flex flex-1 flex-col-reverse md:flex-row md:items-start">
      {/* Right Column (RTL): Naturally Scrollable Image, Brand, Stickers & Color Controls */}
      <section className="w-full shrink-0 border-t border-stone-200/90 bg-white px-5 py-5 md:w-[390px] md:border-t-0 md:border-l lg:w-[440px] xl:w-[480px]">
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <h1 className="text-sm font-extrabold text-stone-900">
              تنظیمات تصویر، برند و عناصر بصری
            </h1>
            <p className="mt-0.5 text-[11px] text-stone-500">
              بارگذاری عکس، کادر مستقل هر اسلاید، امضای برند، استیکرها و رنگ‌بندی
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToStory}
            className="flex h-8 items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-[11px] font-semibold text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            نمای استوری
          </button>
        </div>

        <div className="space-y-7 pb-6">
          {/* 1. Image Upload & Per-Slide Independent Framing */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-bold text-stone-900">
                ۱. بارگذاری عکس و تنظیم مستقل اسلاید ۱، ۲ و ۳
              </label>
              <span className="text-[11px] text-stone-400">
                رنگ‌ها خودکار استخراج می‌شوند
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              className={`flex cursor-pointer items-center gap-3.5 rounded-xl border border-dashed p-3.5 transition-colors ${
                isDragging
                  ? 'border-stone-900 bg-stone-100'
                  : 'border-stone-300 bg-stone-50/70 hover:border-stone-400 hover:bg-stone-50'
              }`}
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-200">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name || 'پیش‌نمایش عکس'}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-stone-500">
                    <Upload className="h-5 w-5" />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1 text-right">
                <p className="text-xs font-bold text-stone-900">
                  بارگذاری عکس جدید از گوشی یا کامپیوتر
                </p>
                <p className="mt-0.5 text-[11px] text-stone-500">
                  کلیک کنید یا فایل تصویر (JPG, PNG, WebP) را اینجا بکشید
                </p>
              </div>
            </div>

            {/* Per-Slide Independent Framing */}
            <div className="mt-3 rounded-xl border border-stone-200 bg-stone-50/60 p-3.5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="grid flex-1 grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-0.5">
                  {([1, 2, 3] as const).map((sNum) => (
                    <button
                      key={sNum}
                      type="button"
                      onClick={() => handleSelectFramingSlide(sNum)}
                      className={`h-7 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        framingSlide === sNum
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      اسلاید {toPersianDigits(sNum)}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => resetSlideTransform(framingSlide)}
                  title="بازنشانی کادر این اسلاید"
                  className="flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-stone-900 whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  پیش‌فرض
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>بزرگ‌نمایی</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(Math.round(currentTransform.zoom * 100))}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={2}
                    step={0.05}
                    value={currentTransform.zoom}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        zoom: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>گردی گوشه‌ها</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(currentTransform.radius)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={32}
                    step={1}
                    value={currentTransform.radius}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        radius: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>چپ و راست</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(currentTransform.offsetX)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    step={1}
                    value={currentTransform.offsetX}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        offsetX: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>بالا و پایین</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(currentTransform.offsetY)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-40}
                    max={40}
                    step={1}
                    value={currentTransform.offsetY}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        offsetY: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>روشنایی</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(currentTransform.brightness)}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={70}
                    max={135}
                    step={1}
                    value={currentTransform.brightness}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        brightness: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>کنتراست</span>
                    <span className="tabular-fa font-semibold text-stone-800">
                      {toPersianDigits(currentTransform.contrast)}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={75}
                    max={135}
                    step={1}
                    value={currentTransform.contrast}
                    onChange={(e) =>
                      updateSlideTransform(framingSlide, {
                        contrast: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Product Name & Brand Signature (کافه بیکری زمرد) */}
          <div className="space-y-3.5 border-t border-stone-200 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <EmeraldGem size={16} />
                <span className="text-xs font-bold text-stone-900">
                  ۲. نام محصول و امضای برند
                </span>
              </div>
              <span className="text-[11px] text-stone-400">اختیاری</span>
            </div>

            <div>
              <label
                htmlFor="studio-product-name"
                className="mb-1 block text-[11px] font-medium text-stone-600"
              >
                نام محصول روی استوری
              </label>
              <input
                id="studio-product-name"
                type="text"
                value={product.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="مثلاً: نان ساوردو روستایی و کروسان کره"
                className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-900 outline-none focus:border-stone-900"
              />
            </div>

            <div className="space-y-2">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-stone-50/70 px-3 py-2">
                <span className="text-xs font-semibold text-stone-800">
                  نمایش نام «کافه بیکری زمرد» روی استوری
                </span>
                <input
                  type="checkbox"
                  checked={product.showBrandSignature}
                  onChange={(e) =>
                    updateField('showBrandSignature', e.target.checked)
                  }
                  className="h-4 w-4 cursor-pointer accent-stone-900"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-stone-50/70 px-3 py-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                  <EmeraldGem size={14} />
                  نمایش نشان زمرد کنار عنوان
                </span>
                <input
                  type="checkbox"
                  checked={product.showEmeraldGem}
                  onChange={(e) =>
                    updateField('showEmeraldGem', e.target.checked)
                  }
                  className="h-4 w-4 cursor-pointer accent-stone-900"
                />
              </label>
            </div>

            {(product.showBrandSignature || product.showEmeraldGem) && (
              <div className="space-y-2.5 pt-1">
                <div>
                  <span className="mb-1.5 block text-[11px] font-medium text-stone-500">
                    محل قرارگیری امضای برند
                  </span>
                  <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-100 p-1">
                    <button
                      type="button"
                      onClick={() => updateField('brandPosition', 'top')}
                      className={`h-8 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                        product.brandPosition === 'top'
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      بالای تصویر
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField('brandPosition', 'bottom')}
                      className={`h-8 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                        product.brandPosition === 'bottom'
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      پایین تصویر
                    </button>
                  </div>
                </div>

                {product.showBrandSignature && (
                  <div>
                    <label
                      htmlFor="studio-brand-name"
                      className="mb-1 block text-[11px] font-medium text-stone-500"
                    >
                      متن امضای برند
                    </label>
                    <input
                      id="studio-brand-name"
                      type="text"
                      value={product.shopName}
                      onChange={(e) => updateField('shopName', e.target.value)}
                      placeholder="کافه بیکری زمرد"
                      className="h-9 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-900 outline-none focus:border-stone-900"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3. Visual Elements & Decorative Stickers */}
          <div className="space-y-3 border-t border-stone-200 pt-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="block text-xs font-bold text-stone-900">
                  ۳. عناصر بصری و استیکرهای تزئینی
                </span>
                <span className="text-[11px] text-stone-500">
                  سنگ زمرد و المان‌های گرافیکی نان و قهوه
                </span>
              </div>
              {activeStickerCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllStickers}
                  className="text-[11px] font-medium text-stone-500 transition-colors hover:text-red-600 whitespace-nowrap"
                >
                  خاموش کردن همه
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {STICKER_CATALOG.map((meta) => {
                const found = stickers.find((s) => s.kind === meta.kind);
                const isActive = Boolean(found?.enabled);
                const isFocused = selectedSticker?.kind === meta.kind;
                return (
                  <button
                    key={meta.kind}
                    type="button"
                    onClick={() => handleToggleStickerKind(meta.kind)}
                    className={`relative flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition-colors ${
                      isFocused
                        ? 'border-stone-900 bg-stone-900/5 ring-1 ring-stone-900'
                        : isActive
                        ? 'border-emerald-700/50 bg-emerald-50/40'
                        : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="absolute top-1.5 left-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-700 text-white"
                        aria-hidden="true"
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                    <StickerGraphic kind={meta.kind} size={38} />
                    <span className="line-clamp-1 text-[10.5px] font-semibold text-stone-800">
                      {meta.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedSticker && (
              <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <StickerGraphic
                      kind={selectedSticker.kind}
                      size={26}
                      className="shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="block truncate text-xs font-bold text-stone-900">
                        {getStickerMeta(selectedSticker.kind).label}
                      </span>
                      <span className="text-[10.5px] text-stone-500">
                        {getStickerMeta(selectedSticker.kind).groupLabel}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateSticker(selectedSticker.kind, {
                        enabled: false,
                      })
                    }
                    className="flex h-7 items-center gap-1 rounded-md px-2 text-[11px] font-medium text-stone-500 hover:bg-stone-200/70 hover:text-red-700 whitespace-nowrap"
                  >
                    <X className="h-3.5 w-3.5" />
                    حذف از تصویر
                  </button>
                </div>

                <div>
                  <span className="mb-1 block text-[11px] font-medium text-stone-500">
                    نمایش در کدام اسلاید؟
                  </span>
                  <div className="grid grid-cols-4 gap-1 rounded-lg bg-stone-200/70 p-0.5">
                    {(
                      [
                        { id: 'all', label: 'همه' },
                        { id: 1, label: 'اسلاید ۱' },
                        { id: 2, label: 'اسلاید ۲' },
                        { id: 3, label: 'اسلاید ۳' },
                      ] as Array<{ id: StickerSlideScope; label: string }>
                    ).map((opt) => (
                      <button
                        key={String(opt.id)}
                        type="button"
                        onClick={() =>
                          handleUpdateSticker(selectedSticker.kind, {
                            slides: opt.id,
                          })
                        }
                        className={`h-7 rounded-md text-[10.5px] font-semibold transition-colors whitespace-nowrap ${
                          selectedSticker.slides === opt.id
                            ? 'bg-white text-stone-900 shadow-xs'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="mb-1 block text-[11px] font-medium text-stone-500">
                    جایگاه سریع در کادر
                  </span>
                  <div className="grid grid-cols-4 gap-1">
                    {[
                      { label: 'بالا راست', x: 83, y: 19 },
                      { label: 'بالا چپ', x: 17, y: 19 },
                      { label: 'پایین راست', x: 83, y: 78 },
                      { label: 'پایین چپ', x: 17, y: 78 },
                    ].map((pos) => (
                      <button
                        key={pos.label}
                        type="button"
                        onClick={() =>
                          handleUpdateSticker(selectedSticker.kind, {
                            x: pos.x,
                            y: pos.y,
                          })
                        }
                        className="h-7 rounded-md border border-stone-200 bg-white text-[10.5px] font-medium text-stone-700 transition-colors hover:border-stone-900 whitespace-nowrap"
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-0.5">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                      <span>اندازه</span>
                      <span className="tabular-fa font-semibold text-stone-800">
                        {toPersianDigits(Math.round(selectedSticker.scale * 100))}٪
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.55}
                      max={1.7}
                      step={0.05}
                      value={selectedSticker.scale}
                      onChange={(e) =>
                        handleUpdateSticker(selectedSticker.kind, {
                          scale: Number(e.target.value),
                        })
                      }
                      className="h-1.5 w-full cursor-pointer accent-stone-900"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                      <span>چرخش</span>
                      <span className="tabular-fa font-semibold text-stone-800">
                        {toPersianDigits(selectedSticker.rotation)}°
                      </span>
                    </div>
                    <input
                      type="range"
                      min={-45}
                      max={45}
                      step={1}
                      value={selectedSticker.rotation}
                      onChange={(e) =>
                        handleUpdateSticker(selectedSticker.kind, {
                          rotation: Number(e.target.value),
                        })
                      }
                      className="h-1.5 w-full cursor-pointer accent-stone-900"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                      <span>موقعیت افقی</span>
                      <span className="tabular-fa font-semibold text-stone-800">
                        {toPersianDigits(selectedSticker.x)}٪
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={92}
                      step={1}
                      value={selectedSticker.x}
                      onChange={(e) =>
                        handleUpdateSticker(selectedSticker.kind, {
                          x: Number(e.target.value),
                        })
                      }
                      className="h-1.5 w-full cursor-pointer accent-stone-900"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                      <span>موقعیت عمودی</span>
                      <span className="tabular-fa font-semibold text-stone-800">
                        {toPersianDigits(selectedSticker.y)}٪
                      </span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={92}
                      step={1}
                      value={selectedSticker.y}
                      onChange={(e) =>
                        handleUpdateSticker(selectedSticker.kind, {
                          y: Number(e.target.value),
                        })
                      }
                      className="h-1.5 w-full cursor-pointer accent-stone-900"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. Auto Product-Matched 3-Slide Contrast Palette */}
          <div className="border-t border-stone-200 pt-6">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Palette className="h-4 w-4 text-stone-700" />
                <span className="text-xs font-bold text-stone-900">
                  ۴. تنوع رنگ سه‌اسلایده همرنگ محصول
                </span>
              </div>
              <button
                type="button"
                onClick={onReExtractColor}
                className="flex items-center gap-1 text-[11px] font-medium text-stone-500 transition-colors hover:text-stone-900 whitespace-nowrap"
              >
                <RefreshCw
                  className={`h-3 w-3 ${isExtractingColor ? 'animate-spin' : ''}`}
                />
                استخراج مجدد
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
              {moods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => updateField('colorMood', m.id)}
                  className={`h-8 rounded-md px-2 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    product.colorMood === m.id
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="mt-3">
              <p className="mb-2 text-[11px] text-stone-500">
                رنگ‌های استخراج‌شده از تصویر محصول:
              </p>
              <div className="flex items-center gap-2">
                {extractedPalette.swatches.map((hex) => {
                  const isSelected =
                    product.selectedColorHex.toUpperCase() === hex.toUpperCase();
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          autoColorMatch: true,
                          selectedColorHex: hex,
                        }))
                      }
                      title={`رنگ ${hex}`}
                      aria-label={`انتخاب رنگ ${hex}`}
                      className={`relative flex h-9 w-9 items-center justify-center rounded-lg border transition-transform hover:scale-105 ${
                        isSelected
                          ? 'border-stone-900 ring-2 ring-stone-900 ring-offset-2'
                          : 'border-black/15'
                      }`}
                      style={{ backgroundColor: hex }}
                    >
                      {isSelected && (
                        <Check className="h-4 w-4 text-white drop-shadow" />
                      )}
                    </button>
                  );
                })}

                <label
                  title="انتخاب رنگ دلخواه"
                  className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-stone-300 bg-stone-50 text-stone-600 hover:border-stone-400"
                >
                  <Plus className="h-4 w-4" />
                  <input
                    type="color"
                    value={product.selectedColorHex}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        autoColorMatch: false,
                        selectedColorHex: e.target.value.toUpperCase(),
                      }))
                    }
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* 5. Advanced Background Gradient Studio */}
          <div className="space-y-4 border-t border-stone-200 pt-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-stone-700" />
                <div>
                  <span className="block text-xs font-bold text-stone-900">
                    ۵. تنظیمات پیشرفته گرادینت پس‌زمینه
                  </span>
                  <span className="text-[11px] text-stone-500">
                    کنترل دقیق زاویه، نوع گرادینت و ترکیب رنگ هر اسلاید
                  </span>
                </div>
              </div>
              {currentGradient.enabled && (
                <button
                  type="button"
                  onClick={() => resetSlideGradientToAuto(gradientSlide)}
                  className="flex items-center gap-1 text-[11px] font-medium text-stone-500 transition-colors hover:text-stone-900 whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  خودکار
                </button>
              )}
            </div>

            {/* Slide Selector for Gradient */}
            <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
              {([1, 2, 3] as const).map((sNum) => {
                const isCustom = Boolean(product.slideGradients?.[sNum]?.enabled);
                return (
                  <button
                    key={sNum}
                    type="button"
                    onClick={() => handleSelectGradientSlide(sNum)}
                    className={`h-8 rounded-md px-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                      gradientSlide === sNum
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    اسلاید {toPersianDigits(sNum)}
                    {isCustom ? ' · دستی' : ''}
                  </button>
                );
              })}
            </div>

            {/* Live Gradient Preview Bar + Enable Switch */}
            <div className="overflow-hidden rounded-xl border border-stone-200">
              <div
                className="flex h-12 w-full items-center justify-between px-3.5 text-[11px] font-semibold transition-colors"
                style={{
                  background: buildCssGradient(currentSlideTheme),
                  color: currentSlideTheme.textPrimary,
                }}
              >
                <span>
                  {currentGradient.enabled
                    ? currentSlideTheme.gradientType === 'radial'
                      ? 'گرادینت شعاعی سفارشی'
                      : `گرادینت خطی · زاویه ${toPersianDigits(Math.round(currentSlideTheme.gradientAngle))}°`
                    : 'حالت خودکار همرنگ محصول'}
                </span>
                <span className="tabular-fa opacity-85">
                  اسلاید {toPersianDigits(gradientSlide)}
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between bg-stone-50/80 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-stone-800">
                  فعال‌سازی گرادینت سفارشی برای اسلاید {toPersianDigits(gradientSlide)}
                </span>
                <input
                  type="checkbox"
                  checked={currentGradient.enabled}
                  onChange={(e) =>
                    updateSlideGradient(gradientSlide, {
                      enabled: e.target.checked,
                    })
                  }
                  className="h-4 w-4 cursor-pointer accent-stone-900"
                />
              </label>
            </div>

            {/* Curated Artisanal Gradient Presets */}
            <div>
              <span className="mb-2 block text-[11px] font-medium text-stone-500">
                ترکیب‌های آماده (با یک کلیک اعمال می‌شود):
              </span>
              <div className="grid grid-cols-3 gap-2">
                {GRADIENT_RECIPES.map((recipe) => {
                  const previewCss =
                    recipe.type === 'radial'
                      ? `radial-gradient(circle at 50% 34%, ${recipe.startColor} 0%, ${recipe.midColor} ${recipe.midpoint}%, ${recipe.endColor} 100%)`
                      : recipe.useMidColor
                      ? `linear-gradient(${recipe.angle}deg, ${recipe.startColor} 0%, ${recipe.midColor} ${recipe.midpoint}%, ${recipe.endColor} 100%)`
                      : `linear-gradient(${recipe.angle}deg, ${recipe.startColor} 0%, ${recipe.endColor} 100%)`;

                  return (
                    <button
                      key={recipe.id}
                      type="button"
                      onClick={() => applyGradientRecipe(recipe)}
                      className="group flex flex-col overflow-hidden rounded-lg border border-stone-200 bg-white text-right transition-colors hover:border-stone-900"
                    >
                      <span
                        className="block h-7 w-full"
                        style={{ background: previewCss }}
                        aria-hidden="true"
                      />
                      <span className="truncate px-2 py-1.5 text-[10.5px] font-semibold text-stone-800">
                        {recipe.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detailed Controls: Type, Angle, Color Stops, Midpoint & Glow */}
            <div className="space-y-4 rounded-xl border border-stone-200 bg-stone-50/70 p-3.5">
              {/* Gradient Type */}
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() =>
                    updateSlideGradient(gradientSlide, {
                      enabled: true,
                      type: 'linear',
                    })
                  }
                  className={`h-8 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    currentSlideTheme.gradientType === 'linear'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  گرادینت خطی
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateSlideGradient(gradientSlide, {
                      enabled: true,
                      type: 'radial',
                    })
                  }
                  className={`h-8 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    currentSlideTheme.gradientType === 'radial'
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  گرادینت شعاعی
                </button>
              </div>

              {/* Angle Control (Linear Mode) */}
              {currentSlideTheme.gradientType === 'linear' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-stone-600">
                    <div className="flex items-center gap-2">
                      <span
                        className="relative flex h-6 w-6 items-center justify-center rounded-full border border-stone-300 bg-white"
                        aria-hidden="true"
                      >
                        <span
                          className="block h-2.5 w-[2px] origin-bottom -translate-y-1 rounded-full bg-stone-900"
                          style={{
                            transform: `rotate(${currentSlideTheme.gradientAngle}deg)`,
                          }}
                        />
                      </span>
                      <span>زاویه تابش گرادینت</span>
                    </div>
                    <span className="tabular-fa font-bold text-stone-900">
                      {toPersianDigits(Math.round(currentSlideTheme.gradientAngle))}°
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={360}
                    step={5}
                    value={currentSlideTheme.gradientAngle}
                    onChange={(e) =>
                      updateSlideGradient(gradientSlide, {
                        enabled: true,
                        type: 'linear',
                        angle: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />

                  <div className="grid grid-cols-5 gap-1">
                    {[
                      { label: 'عمودی', deg: 180 },
                      { label: 'مورب ↘', deg: 135 },
                      { label: 'افقی', deg: 90 },
                      { label: 'مورب ↙', deg: 225 },
                      { label: 'معکوس', deg: 0 },
                    ].map((dir) => (
                      <button
                        key={dir.deg}
                        type="button"
                        onClick={() =>
                          updateSlideGradient(gradientSlide, {
                            enabled: true,
                            type: 'linear',
                            angle: dir.deg,
                          })
                        }
                        className={`h-7 rounded-md border text-[10px] font-semibold transition-colors whitespace-nowrap ${
                          Math.round(currentSlideTheme.gradientAngle) === dir.deg &&
                          currentGradient.enabled
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        {dir.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Stops: Start, Optional Mid, End + Swap */}
              <div className="space-y-2.5 border-t border-stone-200/80 pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-stone-700">
                    ترکیب رنگ‌های گرادینت
                  </span>
                  <button
                    type="button"
                    onClick={swapGradientColors}
                    className="flex items-center gap-1 text-[11px] font-medium text-stone-600 transition-colors hover:text-stone-900 whitespace-nowrap"
                  >
                    <ArrowLeftRight className="h-3 w-3" />
                    جابه‌جایی رنگ‌ها
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-2">
                    <input
                      type="color"
                      value={currentSlideTheme.bgStart}
                      onChange={(e) =>
                        updateSlideGradient(gradientSlide, {
                          enabled: true,
                          startColor: e.target.value.toUpperCase(),
                        })
                      }
                      className="h-7 w-7 shrink-0 cursor-pointer rounded border border-black/15"
                    />
                    <div className="min-w-0">
                      <span className="block text-[10.5px] font-semibold text-stone-800">
                        رنگ شروع
                      </span>
                      <span
                        dir="ltr"
                        className="block truncate font-mono text-[10px] text-stone-500"
                      >
                        {currentSlideTheme.bgStart}
                      </span>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-2">
                    <input
                      type="color"
                      value={currentSlideTheme.bgEnd}
                      onChange={(e) =>
                        updateSlideGradient(gradientSlide, {
                          enabled: true,
                          endColor: e.target.value.toUpperCase(),
                        })
                      }
                      className="h-7 w-7 shrink-0 cursor-pointer rounded border border-black/15"
                    />
                    <div className="min-w-0">
                      <span className="block text-[10.5px] font-semibold text-stone-800">
                        رنگ پایان
                      </span>
                      <span
                        dir="ltr"
                        className="block truncate font-mono text-[10px] text-stone-500"
                      >
                        {currentSlideTheme.bgEnd}
                      </span>
                    </div>
                  </label>
                </div>

                {/* Optional 3rd Middle Color Stop */}
                <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2">
                  <span className="text-[11px] font-semibold text-stone-800">
                    افزودن رنگ میانی (ترکیب سه‌رنگه)
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(currentGradient.enabled && currentGradient.useMidColor)}
                    onChange={(e) =>
                      updateSlideGradient(gradientSlide, {
                        enabled: true,
                        useMidColor: e.target.checked,
                        midColor:
                          currentGradient.midColor ||
                          mixHexColors(
                            currentSlideTheme.bgStart,
                            currentSlideTheme.bgEnd,
                            0.5
                          ),
                      })
                    }
                    className="h-4 w-4 cursor-pointer accent-stone-900"
                  />
                </label>

                {currentGradient.enabled && currentGradient.useMidColor && (
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-stone-200 bg-white px-2.5 py-2">
                    <input
                      type="color"
                      value={currentGradient.midColor}
                      onChange={(e) =>
                        updateSlideGradient(gradientSlide, {
                          enabled: true,
                          useMidColor: true,
                          midColor: e.target.value.toUpperCase(),
                        })
                      }
                      className="h-7 w-7 shrink-0 cursor-pointer rounded border border-black/15"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[11px] font-semibold text-stone-800">
                        رنگ میانی
                      </span>
                      <span
                        dir="ltr"
                        className="block font-mono text-[10px] text-stone-500"
                      >
                        {currentGradient.midColor}
                      </span>
                    </div>
                  </label>
                )}

                {/* Midpoint / Blend Balance Slider */}
                <div className="pt-1">
                  <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                    <span>نقطه ترکیب رنگ‌ها</span>
                    <span className="tabular-fa font-semibold text-stone-900">
                      {toPersianDigits(Math.round(currentSlideTheme.gradientMidpoint))}٪
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={85}
                    step={1}
                    value={currentSlideTheme.gradientMidpoint}
                    onChange={(e) =>
                      updateSlideGradient(gradientSlide, {
                        enabled: true,
                        midpoint: Number(e.target.value),
                      })
                    }
                    className="h-1.5 w-full cursor-pointer accent-stone-900"
                  />
                </div>

                {/* Soft Studio Ambient Glow Toggle */}
                <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-white px-3 py-2">
                  <span className="text-[11px] font-semibold text-stone-800">
                    درخشش نرم نوری در گوشه پس‌زمینه
                  </span>
                  <input
                    type="checkbox"
                    checked={currentSlideTheme.softGlow}
                    onChange={(e) =>
                      updateSlideGradient(gradientSlide, {
                        enabled: true,
                        softGlow: e.target.checked,
                      })
                    }
                    className="h-4 w-4 cursor-pointer accent-stone-900"
                  />
                </label>

                <button
                  type="button"
                  onClick={applyCurrentGradientToAll}
                  className="h-9 w-full rounded-lg border border-stone-300 bg-white text-xs font-semibold text-stone-800 transition-colors hover:border-stone-900 hover:bg-stone-50 whitespace-nowrap"
                >
                  اعمال این گرادینت روی هر ۳ اسلاید
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Left Column (RTL): Sticky Full-Frame Live Preview Stage */}
      <section className="flex w-full flex-1 flex-col bg-[#F6F6F3] px-5 py-4 md:sticky md:top-16 md:h-[calc(100dvh-4rem)] md:overflow-hidden lg:px-8">
        <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 pb-3">
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-stone-900 sm:text-base">
              پیش‌نمایش زنده تغییرات
            </h2>
            <p className="mt-0.5 text-[11px] text-stone-500">
              این پیش‌نمایش هنگام اسکرول تنظیمات ثابت می‌ماند تا همه تغییرات را لحظه‌ای ببینید
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg bg-stone-200/75 p-1">
            {(
              [
                { id: 1, label: 'اسلاید ۱' },
                { id: 2, label: 'اسلاید ۲' },
                { id: 3, label: 'اسلاید ۳' },
                { id: 'all', label: 'هر ۳ اسلاید' },
              ] as Array<{ id: 1 | 2 | 3 | 'all'; label: string }>
            ).map((opt) => (
              <button
                key={String(opt.id)}
                type="button"
                onClick={() => {
                  setPreviewMode(opt.id);
                  if (opt.id !== 'all') {
                    setFramingSlide(opt.id);
                    setGradientSlide(opt.id);
                  }
                }}
                className={`h-8 rounded-md px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  previewMode === opt.id
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center">
          {previewMode === 'all' ? (
            <div className="grid w-full max-w-[960px] grid-cols-1 gap-4 sm:grid-cols-3">
              {([1, 2, 3] as const).map((num) => (
                <div key={num} className="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewMode(num);
                      setFramingSlide(num);
                      setGradientSlide(num);
                    }}
                    className="text-xs font-bold text-stone-700 transition-colors hover:text-stone-900 whitespace-nowrap"
                  >
                    اسلاید {toPersianDigits(num)}
                  </button>
                  <div className="w-full max-w-[min(260px,calc((100dvh-14.5rem)*9/16))] min-w-[130px] overflow-hidden rounded-[20px] shadow-sm ring-1 ring-black/10">
                    <ResponsiveSlideFrame
                      slideNumber={num}
                      product={product}
                      theme={getSlideTheme(palette, num)}
                      compact
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex w-full flex-col items-center justify-center gap-3">
              <div className="w-full max-w-[min(330px,calc((100dvh-15rem)*9/16))] min-w-[170px] overflow-hidden rounded-[22px] shadow-md ring-1 ring-black/10">
                <ResponsiveSlideFrame
                  slideNumber={previewMode}
                  product={product}
                  theme={getSlideTheme(palette, previewMode)}
                />
              </div>

              <button
                type="button"
                onClick={() => onDownloadSlide(previewMode)}
                disabled={downloadingTarget !== null}
                className="flex h-9 items-center gap-2 rounded-lg border border-stone-200 bg-white px-4 text-xs font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                {downloadingTarget === previewMode
                  ? 'در حال ذخیره...'
                  : `دانلود اسلاید ${toPersianDigits(previewMode)} (PNG)`}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
