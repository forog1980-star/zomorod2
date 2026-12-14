import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import {
  ColorMood,
  ComputedStoryPalette,
  DecorativeStickerItem,
  ExtractedPalette,
  SlideImageTransform,
  StickerKind,
  StickerSlideScope,
  StoryProduct,
} from '../types/story';
import { DEFAULT_SLIDE_TRANSFORM } from '../data/presets';
import { getSlideTheme } from '../utils/colorExtractor';
import { toPersianDigits } from '../utils/persian';
import {
  STICKER_CATALOG,
  createStickerFromKind,
  getStickerMeta,
} from '../utils/stickerVectors';
import { EmeraldGem } from './EmeraldGem';
import { StickerGraphic } from './DecorativeStickers';
import { StorySlideCard } from './StorySlideCard';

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

  return (
    <div className="flex flex-1 flex-col lg:h-[calc(100vh-4rem)] lg:flex-row lg:overflow-hidden">
      {/* Right Column (RTL): Scrollable Image, Brand, Stickers & Color Controls */}
      <section className="w-full shrink-0 overflow-y-auto border-l border-stone-200/90 bg-white px-5 py-5 lg:h-full lg:w-[450px] xl:w-[490px]">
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
        </div>
      </section>

      {/* Left Column (RTL): Live Preview Stage */}
      <section className="flex flex-1 flex-col overflow-y-auto bg-[#F6F6F3] px-5 py-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-stone-900">
              پیش‌نمایش زنده تغییرات
            </h2>
            <p className="mt-0.5 text-xs text-stone-500">
              هر تغییر در عکس، امضای برند، استیکر یا رنگ‌بندی بلافاصله اینجا دیده می‌شود
            </p>
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-stone-200/75 p-1">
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
                  if (opt.id !== 'all') setFramingSlide(opt.id);
                }}
                className={`h-8 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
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

        {previewMode === 'all' ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {([1, 2, 3] as const).map((num) => (
              <div key={num} className="flex flex-col gap-2.5">
                <span className="text-center text-xs font-bold text-stone-700">
                  اسلاید {toPersianDigits(num)}
                </span>
                <div className="overflow-hidden rounded-[20px] shadow-sm ring-1 ring-black/10">
                  <StorySlideCard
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
          <div className="flex flex-1 flex-col items-center justify-center gap-4 py-2">
            <div className="w-full max-w-[330px] overflow-hidden rounded-[24px] shadow-md ring-1 ring-black/10">
              <StorySlideCard
                slideNumber={previewMode}
                product={product}
                theme={getSlideTheme(palette, previewMode)}
              />
            </div>

            <button
              type="button"
              onClick={() => onDownloadSlide(previewMode)}
              disabled={downloadingTarget !== null}
              className="flex h-10 items-center gap-2 rounded-lg border border-stone-200 bg-white px-5 text-xs font-semibold text-stone-800 transition-colors hover:border-stone-400 hover:bg-stone-50 disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              {downloadingTarget === previewMode
                ? 'در حال ذخیره...'
                : `دانلود اسلاید ${toPersianDigits(previewMode)} (PNG)`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
