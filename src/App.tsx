import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, Play } from 'lucide-react';
import { CATEGORY_PRESETS } from './data/presets';
import { ColorMood, ExtractedPalette, StoryProduct } from './types/story';
import {
  buildStoryPalette,
  extractPaletteFromImage,
  getSlideTheme,
} from './utils/colorExtractor';
import { downloadAllSlidesPng, downloadSlidePng } from './utils/canvasExporter';
import { EditorPanel, EditorTab } from './components/EditorPanel';
import { StorySlideCard } from './components/StorySlideCard';
import { StoryPlayerModal } from './components/StoryPlayerModal';
import { SuggestionsDrawer } from './components/SuggestionsDrawer';
import { EditableLayersDrawer } from './components/EditableLayersDrawer';
import { toPersianDigits } from './utils/persian';

const STORAGE_KEY = 'bakery_story_studio_v2';

const DEFAULT_SHOP_PREFS = {
  shopName: 'نان و قهوه',
  shopHandle: '@nanoghahveh',
  deliveryNote: 'دوربین گوشی را بگیرید یا روی دکمه بالا بزنید',
};

const VALID_MOODS: ColorMood[] = ['contrast', 'soft', 'deep'];

function getInitialProduct(): StoryProduct {
  const basePreset = CATEGORY_PRESETS[0].data;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoryProduct>;
      if (parsed && typeof parsed.name === 'string') {
        const mood: ColorMood =
          parsed.colorMood && VALID_MOODS.includes(parsed.colorMood)
            ? parsed.colorMood
            : 'contrast';
        return {
          ...basePreset,
          ...DEFAULT_SHOP_PREFS,
          ...parsed,
          colorMood: mood,
          showSpecs: Boolean(parsed.showSpecs),
          showQrCode: Boolean(parsed.showQrCode),
          imageUrl:
            parsed.imageUrl && !parsed.imageUrl.startsWith('blob:')
              ? parsed.imageUrl
              : basePreset.imageUrl,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    ...basePreset,
    ...DEFAULT_SHOP_PREFS,
  };
}

export default function App() {
  const [product, setProduct] = useState<StoryProduct>(getInitialProduct);
  const [activeTab, setActiveTab] = useState<EditorTab>('intro');
  const [activePresetId, setActivePresetId] = useState<string>('preset-bread');
  const [extractedPalette, setExtractedPalette] = useState<ExtractedPalette>({
    dominant: product.selectedColorHex,
    secondary: product.secondaryColorHex,
    swatches: [
      product.selectedColorHex,
      product.secondaryColorHex,
      '#6E4C2D',
      '#B48A5A',
      '#3E2A1A',
    ],
  });
  const [isExtractingColor, setIsExtractingColor] = useState(false);
  const [downloadingTarget, setDownloadingTarget] = useState<
    null | 'all' | 1 | 2 | 3
  >(null);
  const [playerState, setPlayerState] = useState<{
    open: boolean;
    initialSlide: 1 | 2 | 3;
  }>({ open: false, initialSlide: 1 });
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const toSave: StoryProduct = {
        ...product,
        imageUrl:
          product.imageUrl.startsWith('data:') && product.imageUrl.length > 800_000
            ? CATEGORY_PRESETS[0].data.imageUrl
            : product.imageUrl,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore quota errors
    }
  }, [product]);

  const runColorExtraction = useCallback(
    async (imageUrl: string, applyImmediately: boolean) => {
      if (!imageUrl) return;
      setIsExtractingColor(true);
      const palette = await extractPaletteFromImage(imageUrl);
      setExtractedPalette(palette);
      if (applyImmediately) {
        setProduct((prev) => ({
          ...prev,
          autoColorMatch: true,
          selectedColorHex: palette.dominant,
          secondaryColorHex: palette.secondary,
        }));
      }
      setIsExtractingColor(false);
    },
    []
  );

  useEffect(() => {
    void runColorExtraction(product.imageUrl, product.autoColorMatch);
  }, [product.imageUrl, runColorExtraction, product.autoColorMatch]);

  const storyPalette = useMemo(
    () =>
      buildStoryPalette(
        product.selectedColorHex,
        product.secondaryColorHex,
        product.colorMood
      ),
    [product.selectedColorHex, product.secondaryColorHex, product.colorMood]
  );

  const showToast = useCallback((msg: string) => {
    setFeedbackMessage(msg);
    window.setTimeout(() => {
      setFeedbackMessage((cur) => (cur === msg ? null : cur));
    }, 2600);
  }, []);

  const handleApplyPreset = useCallback(
    (presetId: string) => {
      const found = CATEGORY_PRESETS.find((p) => p.id === presetId);
      if (!found) return;
      setActivePresetId(presetId);
      setProduct((prev) => ({
        ...found.data,
        shopName: prev.shopName,
        shopHandle: prev.shopHandle,
        deliveryNote: prev.deliveryNote,
      }));
      showToast(`قالب «${found.shortLabel}» بارگذاری شد`);
    },
    [showToast]
  );

  const handleImageFileSelected = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const dataUrl = reader.result;
          setActivePresetId('');
          setProduct((prev) => ({
            ...prev,
            imageUrl: dataUrl,
            imageZoom: 1,
            imageOffsetY: 0,
            autoColorMatch: true,
          }));
          showToast('عکس محصول بارگذاری شد و پالت رنگی هر سه اسلاید هماهنگ شد');
        }
      };
      reader.readAsDataURL(file);
    },
    [showToast]
  );

  const handleDownloadSingle = async (slideNumber: 1 | 2 | 3) => {
    if (downloadingTarget !== null) return;
    setDownloadingTarget(slideNumber);
    try {
      await downloadSlidePng(slideNumber, product, storyPalette);
      showToast(`اسلاید ${toPersianDigits(slideNumber)} با کیفیت ۱۰۸۰×۱۹۲۰ ذخیره شد`);
    } catch {
      showToast('خطا در ذخیره تصویر. لطفاً دوباره امتحان کنید.');
    } finally {
      setDownloadingTarget(null);
    }
  };

  const handleDownloadAll = async () => {
    if (downloadingTarget !== null) return;
    setDownloadingTarget('all');
    try {
      await downloadAllSlidesPng(product, storyPalette);
      showToast('هر ۳ اسلاید با کیفیت کامل ۱۰۸۰×۱۹۲۰ دانلود شدند');
    } catch {
      showToast('خطا در ذخیره اسلایدها. لطفاً دوباره امتحان کنید.');
    } finally {
      setDownloadingTarget(null);
    }
  };

  const handleReset = () => {
    const first = CATEGORY_PRESETS[0];
    setActivePresetId(first.id);
    setProduct({
      ...first.data,
      ...DEFAULT_SHOP_PREFS,
    });
    setActiveTab('intro');
    showToast('تنظیمات به حالت پیش‌فرض بازنشانی شد');
  };

  const slideMeta: Array<{
    num: 1 | 2 | 3;
    title: string;
    role: string;
    tab: EditorTab;
  }> = [
    { num: 1, title: 'اسلاید ۱ · عکس و نام', role: 'زمینه همرنگ محصول', tab: 'intro' },
    { num: 2, title: 'اسلاید ۲ · قیمت', role: 'زمینه متضاد و خوانا', tab: 'price' },
    { num: 3, title: 'اسلاید ۳ · لینک سفارش', role: 'تنالیته روشن محصول', tab: 'link' },
  ];

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#F6F6F3] text-[#171715]">
      {/* TOP BAR — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-8 border-b border-stone-200 bg-white/95 px-5 backdrop-blur-sm lg:px-8">
        <a
          href="#studio"
          className="text-base font-extrabold tracking-tight text-stone-900 whitespace-nowrap shrink-0"
        >
          استوری‌ساز
        </a>

        <nav className="hidden items-center gap-7 text-xs font-semibold text-stone-600 md:flex">
          <a
            href="#presets"
            className="transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            قالب‌های آماده
          </a>
          <button
            type="button"
            onClick={() => setPlayerState({ open: true, initialSlide: 1 })}
            className="transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            پخش استوری
          </button>
          <button
            type="button"
            onClick={() => setLayersOpen(true)}
            className="transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            لایه‌های قابل ویرایش
          </button>
          <button
            type="button"
            onClick={() => setSuggestionsOpen(true)}
            className="transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            پیشنهاد محتوا
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="transition-colors hover:text-stone-900 whitespace-nowrap shrink-0"
          >
            بازنشانی
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleDownloadAll}
            disabled={downloadingTarget !== null}
            className="flex h-10 items-center gap-2 rounded-lg bg-stone-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            {downloadingTarget === 'all' ? 'در حال ساخت تصاویر...' : 'دانلود هر ۳ اسلاید'}
          </button>
        </div>
      </header>

      {/* MAIN STUDIO WORKSPACE */}
      <main
        id="studio"
        className="flex flex-1 flex-col lg:h-[calc(100vh-4rem)] lg:flex-row lg:overflow-hidden"
      >
        {/* Right Column (in RTL): Clean 3-Step Editor */}
        <section className="w-full shrink-0 lg:h-full lg:w-[400px] xl:w-[420px]">
          <EditorPanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
            product={product}
            onChange={setProduct}
            extractedPalette={extractedPalette}
            isExtractingColor={isExtractingColor}
            onImageFileSelected={handleImageFileSelected}
            onReExtractColor={() => void runColorExtraction(product.imageUrl, true)}
          />
        </section>

        {/* Left/Center Column: 3-Slide Preview Studio */}
        <section className="flex flex-1 flex-col overflow-y-auto px-5 py-6 lg:px-8 xl:px-10">
          {/* Preset Selector Strip */}
          <div
            id="presets"
            className="mb-6 flex flex-col gap-4 border-b border-stone-200/90 pb-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-stone-900 text-balance sm:text-xl">
                استوری سه‌اسلایده محصول
              </h1>
              <p className="mt-1 text-xs text-stone-500">
                چیدمان خلوت و خوانا با کنتراست رنگی هوشمند بین هر سه اسلاید
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_PRESETS.map((preset) => {
                const isActive = activePresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset.id)}
                    className={`h-9 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-stone-900 text-white'
                        : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    {preset.categoryTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Slide Sequence Showcase */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {slideMeta.map((slide) => (
              <div key={slide.num} className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab(slide.tab)}
                    className="text-right transition-colors hover:text-stone-900"
                  >
                    <span className="block text-xs font-bold text-stone-900">
                      {slide.title}
                    </span>
                    <span className="text-[11px] text-stone-500">{slide.role}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setPlayerState({ open: true, initialSlide: slide.num })
                    }
                    className="flex h-8 items-center gap-1 rounded-md px-2 text-[11px] font-semibold text-stone-600 transition-colors hover:bg-stone-200/70 hover:text-stone-900 whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3 w-3" />
                    پیش‌نمایش
                  </button>
                </div>

                <div
                  onClick={() => setActiveTab(slide.tab)}
                  className={`group cursor-pointer overflow-hidden rounded-[20px] shadow-sm ring-1 transition-all duration-150 ${
                    activeTab === slide.tab
                      ? 'ring-2 ring-stone-900 ring-offset-2 ring-offset-[#F6F6F3]'
                      : 'ring-black/10 hover:ring-stone-400'
                  }`}
                >
                  <StorySlideCard
                    slideNumber={slide.num}
                    product={product}
                    theme={getSlideTheme(storyPalette, slide.num)}
                  />
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadSingle(slide.num)}
                    disabled={downloadingTarget !== null}
                    className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 text-xs font-semibold text-stone-800 transition-colors hover:border-stone-300 hover:bg-stone-50 disabled:opacity-50 whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {downloadingTarget === slide.num
                      ? 'در حال ذخیره...'
                      : `دانلود اسلاید ${toPersianDigits(slide.num)} (PNG)`}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quiet Footer Strip inside Studio Stage */}
          <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-stone-200/90 pt-5 text-xs text-stone-500 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block h-3.5 w-3.5 rounded-sm border border-black/15"
                style={{ backgroundColor: storyPalette.slide1.bgStart }}
                aria-hidden="true"
              />
              <span
                className="inline-block h-3.5 w-3.5 rounded-sm border border-black/15"
                style={{ backgroundColor: storyPalette.slide2.bgStart }}
                aria-hidden="true"
              />
              <span
                className="inline-block h-3.5 w-3.5 rounded-sm border border-black/15"
                style={{ backgroundColor: storyPalette.slide3.bgStart }}
                aria-hidden="true"
              />
              <span>پالت سه‌رنگه هماهنگ با محصول</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-fa">خروجی ۱۰۸۰ × ۱۹۲۰ پیکسل</span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setLayersOpen(true)}
                className="font-semibold text-stone-800 underline-offset-4 hover:underline whitespace-nowrap"
              >
                ویرایش لایه‌های SVG
              </button>
              <button
                type="button"
                onClick={() => setPlayerState({ open: true, initialSlide: 1 })}
                className="font-semibold text-stone-800 underline-offset-4 hover:underline whitespace-nowrap"
              >
                پخش آزمایشی استوری
              </button>
            </div>
          </div>
        </section>
      </main>

      {feedbackMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          {feedbackMessage}
        </div>
      )}

      <StoryPlayerModal
        open={playerState.open}
        initialSlide={playerState.initialSlide}
        product={product}
        palette={storyPalette}
        onClose={() => setPlayerState((prev) => ({ ...prev, open: false }))}
        onDownloadSlide={handleDownloadSingle}
      />

      <SuggestionsDrawer
        open={suggestionsOpen}
        onClose={() => setSuggestionsOpen(false)}
        onApplyPreset={handleApplyPreset}
      />

      <EditableLayersDrawer
        open={layersOpen}
        onClose={() => setLayersOpen(false)}
        product={product}
        palette={storyPalette}
      />
    </div>
  );
}
