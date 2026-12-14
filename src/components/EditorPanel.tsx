import React, { useRef, useState } from 'react';
import {
  Check,
  ImagePlus,
  Link2,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ColorMood,
  CustomCategory,
  ExtractedPalette,
  SlideImageTransform,
  StoryProduct,
  VisualStyle,
} from '../types/story';
import {
  DEFAULT_SLIDE_TRANSFORM,
  createEmptySpec,
  getCategoryLabel,
  getQuickSpecsForCategory,
} from '../data/presets';
import {
  cleanNumericInput,
  formatPersianNumberInput,
  formatToman,
  toPersianDigits,
} from '../utils/persian';

export type EditorTab = 'intro' | 'price' | 'link';

interface EditorPanelProps {
  activeTab: EditorTab;
  onTabChange: (tab: EditorTab) => void;
  product: StoryProduct;
  onChange: (updater: (prev: StoryProduct) => StoryProduct) => void;
  categories: CustomCategory[];
  onAddCategory: (label: string) => void;
  onDeleteCategory: (id: string) => void;
  extractedPalette: ExtractedPalette;
  isExtractingColor: boolean;
  onImageFileSelected: (file: File) => void;
  onReExtractColor: () => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  activeTab,
  onTabChange,
  product,
  onChange,
  categories,
  onAddCategory,
  onDeleteCategory,
  extractedPalette,
  isExtractingColor,
  onImageFileSelected,
  onReExtractColor,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [framingSlide, setFramingSlide] = useState<1 | 2 | 3>(1);
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategoryLabel, setNewCategoryLabel] = useState('');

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

  const handleConfirmNewCategory = () => {
    const trimmed = newCategoryLabel.trim();
    if (!trimmed) return;
    onAddCategory(trimmed);
    setNewCategoryLabel('');
    setAddingCategory(false);
  };

  const handleSpecChange = (id: string, key: 'label' | 'value', val: string) => {
    onChange((prev) => ({
      ...prev,
      specs: prev.specs.map((spec) =>
        spec.id === id ? { ...spec, [key]: val } : spec
      ),
    }));
  };

  const handleAddSpec = (label = '', value = '') => {
    onChange((prev) => {
      if (prev.specs.length >= 4) return prev;
      return {
        ...prev,
        showSpecs: true,
        specs: [...prev.specs, { ...createEmptySpec(), label, value }],
      };
    });
  };

  const handleRemoveSpec = (id: string) => {
    onChange((prev) => ({
      ...prev,
      specs: prev.specs.filter((spec) => spec.id !== id),
    }));
  };

  const quickSpecs = getQuickSpecsForCategory(product.category);
  const currentTransform =
    product.slideTransforms?.[framingSlide] ?? DEFAULT_SLIDE_TRANSFORM;

  const tabs: Array<{ id: EditorTab; label: string; icon: React.ReactNode }> = [
    { id: 'intro', label: '۱. عکس و نام', icon: <ImagePlus className="h-3.5 w-3.5" /> },
    { id: 'price', label: '۲. قیمت', icon: <Tag className="h-3.5 w-3.5" /> },
    { id: 'link', label: '۳. لینک سفارش', icon: <Link2 className="h-3.5 w-3.5" /> },
  ];

  const moods: Array<{ id: ColorMood; label: string }> = [
    { id: 'contrast', label: 'متنوع و متضاد' },
    { id: 'soft', label: 'روشن و تیره' },
    { id: 'deep', label: 'کافه‌ای عمیق' },
  ];

  const styles: Array<{ id: VisualStyle; label: string }> = [
    { id: 'editorial', label: 'کلاسیک کافه' },
    { id: 'bold', label: 'پوستر مدرن' },
    { id: 'minimal', label: 'مینیمال' },
  ];

  return (
    <div className="flex h-full flex-col border-l border-stone-200/90 bg-white">
      {/* 3-Step Tab Navigation */}
      <div className="border-b border-stone-200 px-4 pt-4 pb-3">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`flex h-9 items-center justify-center gap-1.5 rounded-md px-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Editor Form */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {/* ============================================================
            TAB 1: دسته‌بندی، عکس با تنظیم مستقل هر اسلاید، نام و تنوع رنگ
           ============================================================ */}
        {activeTab === 'intro' && (
          <div className="space-y-6">
            {/* Category Selector + Add Custom Category */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold text-stone-700">
                  دسته‌بندی محصول
                </label>
                <button
                  type="button"
                  onClick={() => setAddingCategory((v) => !v)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-stone-600 transition-colors hover:text-stone-900 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" />
                  افزودن دسته‌بندی
                </button>
              </div>

              {addingCategory && (
                <div className="mb-2.5 flex items-center gap-1.5">
                  <input
                    type="text"
                    value={newCategoryLabel}
                    onChange={(e) => setNewCategoryLabel(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleConfirmNewCategory();
                    }}
                    placeholder="مثلاً: شیرینی خشک، صبحانه، دسر..."
                    className="h-9 flex-1 rounded-lg border border-stone-300 bg-white px-2.5 text-xs text-stone-900 outline-none focus:border-stone-900"
                  />
                  <button
                    type="button"
                    onClick={handleConfirmNewCategory}
                    className="h-9 rounded-lg bg-stone-900 px-3 text-xs font-semibold text-white hover:bg-stone-800 whitespace-nowrap"
                  >
                    ثبت
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddingCategory(false);
                      setNewCategoryLabel('');
                    }}
                    aria-label="لغو"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:bg-stone-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 gap-1.5">
                {categories.map((cat) => {
                  const selected = product.category === cat.id;
                  return (
                    <div key={cat.id} className="group relative flex items-center">
                      <button
                        type="button"
                        onClick={() => updateField('category', cat.id)}
                        className={`h-10 w-full rounded-lg border px-3 text-xs font-semibold transition-colors truncate ${
                          selected
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                        } ${cat.isCustom ? 'pl-8' : ''}`}
                      >
                        {cat.label}
                      </button>
                      {cat.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCategory(cat.id);
                          }}
                          aria-label={`حذف دسته ${cat.label}`}
                          className={`absolute left-1.5 flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                            selected
                              ? 'text-white/75 hover:bg-white/20 hover:text-white'
                              : 'text-stone-400 hover:bg-stone-200 hover:text-red-600'
                          }`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Image Upload & Per-Slide Independent Framing Controls */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-xs font-semibold text-stone-700">
                  تصویر محصول و تنظیم مستقل هر اسلاید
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

              {/* Independent Per-Slide Framing Box */}
              <div className="mt-3 rounded-xl border border-stone-200 bg-stone-50/60 p-3">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="grid flex-1 grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-0.5">
                    {([1, 2, 3] as const).map((sNum) => (
                      <button
                        key={sNum}
                        type="button"
                        onClick={() => setFramingSlide(sNum)}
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

                <div className="space-y-2.5">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[11px] text-stone-600">
                      <span>بزرگ‌نمایی عکس (اسلاید {toPersianDigits(framingSlide)})</span>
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

                  <div className="grid grid-cols-2 gap-3">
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
                  </div>
                </div>
              </div>
            </div>

            {/* Product Name */}
            <div className="border-t border-stone-200 pt-5">
              <label
                htmlFor="product-name"
                className="mb-1.5 block text-xs font-semibold text-stone-700"
              >
                نام محصول (نمایش در اسلاید اول و دوم)
              </label>
              <input
                id="product-name"
                type="text"
                value={product.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="مثلاً: نان ساوردو روستایی و کروسان کره"
                className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm font-medium text-stone-900 outline-none transition-colors focus:border-stone-900"
              />
            </div>

            {/* Auto Product-Matched 3-Slide Contrast Palette */}
            <div className="border-t border-stone-200 pt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Palette className="h-4 w-4 text-stone-700" />
                  <span className="text-xs font-bold text-stone-900">
                    تنوع رنگ سه‌اسلایده همرنگ محصول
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
        )}

        {/* ============================================================
            TAB 2: قیمت با اعداد فارسی و جداکننده سه‌رقمی
           ============================================================ */}
        {activeTab === 'price' && (
          <div className="space-y-6">
            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="product-price"
                    className="mb-1.5 block text-xs font-semibold text-stone-700"
                  >
                    قیمت فروش (تومان)
                  </label>
                  <input
                    id="product-price"
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={formatPersianNumberInput(product.price)}
                    onChange={(e) =>
                      updateField('price', cleanNumericInput(e.target.value))
                    }
                    placeholder="۱۶۵,۰۰۰"
                    className="tabular-fa h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-left text-sm font-bold text-stone-900 outline-none transition-colors focus:border-stone-900"
                  />
                  <p className="tabular-fa mt-1 text-[11px] text-stone-500">
                    {formatToman(product.price)} تومان
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="product-original-price"
                    className="mb-1.5 block text-xs font-semibold text-stone-700"
                  >
                    قیمت قبل تخفیف (اختیاری)
                  </label>
                  <input
                    id="product-original-price"
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={formatPersianNumberInput(product.originalPrice)}
                    onChange={(e) =>
                      updateField(
                        'originalPrice',
                        cleanNumericInput(e.target.value)
                      )
                    }
                    placeholder="۱۹۰,۰۰۰"
                    className="tabular-fa h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-left text-sm font-medium text-stone-900 outline-none transition-colors focus:border-stone-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="product-unit"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  وزن یا اندازه سرو (زیر نام محصول)
                </label>
                <input
                  id="product-unit"
                  type="text"
                  value={product.unitLabel}
                  onChange={(e) => updateField('unitLabel', e.target.value)}
                  placeholder="مثلاً: هر قرص ۵۰۰ گرمی / هر اسلایس ۱۸۰ گرمی"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="product-price-note"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  توضیح اختیاری زیر قیمت (خالی = خلوت)
                </label>
                <input
                  id="product-price-note"
                  type="text"
                  value={product.priceNote}
                  onChange={(e) => updateField('priceNote', e.target.value)}
                  placeholder="در صورت نیاز یادداشت کوتاه بنویسید..."
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>
            </div>

            {/* Optional Technical Specs Toggle */}
            <div className="border-t border-stone-200 pt-5">
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-stone-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-stone-800">
                  نمایش مشخصات فنی در اسلاید دوم (اختیاری)
                </span>
                <input
                  type="checkbox"
                  checked={product.showSpecs}
                  onChange={(e) => updateField('showSpecs', e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-stone-900"
                />
              </label>

              {product.showSpecs && (
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-900">
                      ردیف‌های مشخصات (حداکثر ۴ مورد)
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddSpec()}
                      disabled={product.specs.length >= 4}
                      className="flex h-8 items-center gap-1 rounded-md bg-stone-100 px-2.5 text-[11px] font-semibold text-stone-800 transition-colors hover:bg-stone-200 disabled:opacity-40 whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      افزودن ردیف
                    </button>
                  </div>

                  <div className="space-y-2">
                    {product.specs.map((spec) => (
                      <div key={spec.id} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={spec.label}
                          onChange={(e) =>
                            handleSpecChange(spec.id, 'label', e.target.value)
                          }
                          placeholder="عنوان"
                          className="h-9 w-[40%] rounded-lg border border-stone-200 bg-white px-2.5 text-xs text-stone-900 outline-none focus:border-stone-900"
                        />
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) =>
                            handleSpecChange(spec.id, 'value', e.target.value)
                          }
                          placeholder="مقدار"
                          className="h-9 flex-1 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-medium text-stone-900 outline-none focus:border-stone-900"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveSpec(spec.id)}
                          aria-label="حذف مشخصه"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] font-medium text-stone-500">
                      پیشنهاد سریع برای «{getCategoryLabel(product.category, categories)}»:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {quickSpecs.map((qs) => (
                        <button
                          key={qs.label}
                          type="button"
                          onClick={() => handleAddSpec(qs.label, qs.value)}
                          disabled={product.specs.length >= 4}
                          className="h-8 rounded-md border border-stone-200 bg-stone-50 px-2.5 text-[11px] font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-white disabled:opacity-40 whitespace-nowrap"
                        >
                          + {qs.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================
            TAB 3: لینک خرید کلیک‌پذیر، QR اختیاری و استایل
           ============================================================ */}
        {activeTab === 'link' && (
          <div className="space-y-6">
            <div className="space-y-3.5">
              <div>
                <label
                  htmlFor="buy-url"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  لینک صفحه سفارش (با کلیک روی دکمه باز می‌شود)
                </label>
                <input
                  id="buy-url"
                  type="url"
                  dir="ltr"
                  value={product.buyUrl}
                  onChange={(e) => updateField('buyUrl', e.target.value)}
                  placeholder="https://yourbakery.ir/order"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-left text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="link-sticker-label"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  متن دکمه سفارش
                </label>
                <input
                  id="link-sticker-label"
                  type="text"
                  value={product.linkStickerLabel}
                  onChange={(e) => updateField('linkStickerLabel', e.target.value)}
                  placeholder="سفارش آنلاین"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="cta-headline"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  تیتر دعوت به خرید (اسلاید ۳)
                </label>
                <input
                  id="cta-headline"
                  type="text"
                  value={product.ctaHeadline}
                  onChange={(e) => updateField('ctaHeadline', e.target.value)}
                  placeholder="همین حالا گرم و تازه سفارش دهید"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>

              <div>
                <label
                  htmlFor="cta-subtext"
                  className="mb-1.5 block text-xs font-semibold text-stone-700"
                >
                  توضیح ارسال یا خرید (اختیاری)
                </label>
                <input
                  id="cta-subtext"
                  type="text"
                  value={product.ctaSubtext}
                  onChange={(e) => updateField('ctaSubtext', e.target.value)}
                  placeholder="ارسال سریع و تازه تا درب منزل"
                  className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none transition-colors focus:border-stone-900"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-stone-200 bg-stone-50/70 px-3.5 py-2.5">
                <span className="text-xs font-semibold text-stone-800">
                  نمایش کد QR قابل اسکن در اسلاید سوم (اختیاری)
                </span>
                <input
                  type="checkbox"
                  checked={product.showQrCode}
                  onChange={(e) => updateField('showQrCode', e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-stone-900"
                />
              </label>

              {product.showQrCode && (
                <div>
                  <label
                    htmlFor="delivery-note"
                    className="mb-1.5 block text-xs font-semibold text-stone-700"
                  >
                    توضیح کنار کد QR
                  </label>
                  <input
                    id="delivery-note"
                    type="text"
                    value={product.deliveryNote}
                    onChange={(e) => updateField('deliveryNote', e.target.value)}
                    placeholder="دوربین گوشی را بگیرید یا روی دکمه بالا بزنید"
                    className="h-10 w-full rounded-lg border border-stone-200 bg-white px-3 text-xs text-stone-900 outline-none focus:border-stone-900"
                  />
                </div>
              )}
            </div>

            <div className="border-t border-stone-200 pt-5">
              <label className="mb-2 block text-xs font-bold text-stone-900">
                سبک فونت و قاب
              </label>
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-100 p-1">
                {styles.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => updateField('visualStyle', st.id)}
                    className={`h-9 rounded-md px-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      product.visualStyle === st.id
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Step Navigation */}
      <div className="flex items-center justify-between border-t border-stone-200 bg-stone-50/70 px-5 py-3">
        <button
          type="button"
          onClick={() =>
            onTabChange(
              activeTab === 'link' ? 'price' : activeTab === 'price' ? 'intro' : 'intro'
            )
          }
          disabled={activeTab === 'intro'}
          className="h-9 rounded-lg px-3 text-xs font-semibold text-stone-600 transition-colors hover:bg-stone-200/70 hover:text-stone-900 disabled:opacity-35 whitespace-nowrap"
        >
          مرحله قبل
        </button>

        <span className="tabular-fa text-[11px] font-medium text-stone-500">
          مرحله {activeTab === 'intro' ? '۱' : activeTab === 'price' ? '۲' : '۳'} از ۳
        </span>

        <button
          type="button"
          onClick={() =>
            onTabChange(
              activeTab === 'intro' ? 'price' : activeTab === 'price' ? 'link' : 'link'
            )
          }
          disabled={activeTab === 'link'}
          className="h-9 rounded-lg bg-stone-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-35 whitespace-nowrap"
        >
          مرحله بعد
        </button>
      </div>
    </div>
  );
};
