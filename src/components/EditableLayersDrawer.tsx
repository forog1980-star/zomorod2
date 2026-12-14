import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import {
  ArrowDown,
  ArrowUp,
  Download,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Palette,
  Sparkles,
  Type as TypeIcon,
  X,
} from 'lucide-react';
import { ComputedStoryPalette, StoryProduct } from '../types/story';
import { getSlideTheme } from '../utils/colorExtractor';
import { calculateDiscountPercent, formatToman, toPersianDigits } from '../utils/persian';

interface EditableLayersDrawerProps {
  open: boolean;
  onClose: () => void;
  product: StoryProduct;
  palette: ComputedStoryPalette;
}

interface ParsedLayer {
  index: number;
  id: string;
  label: string;
  visible: boolean;
  fillColor: string;
}

interface ParsedTextNode {
  index: number;
  text: string;
  fillColor: string;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildLocalSlideSvg(
  slideNum: 1 | 2 | 3,
  product: StoryProduct,
  palette: ComputedStoryPalette
): string {
  const theme = getSlideTheme(palette, slideNum);
  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);

  const bodyLayers =
    slideNum === 1
      ? `
      <g id="layer-photo-placeholder" data-name="قاب تصویر محصول">
        <rect x="96" y="140" width="888" height="1340" rx="38" fill="${theme.surfaceStrong}" stroke="${theme.border}" stroke-width="3" />
        <text x="540" y="820" text-anchor="middle" fill="${theme.textSecondary}" font-family="Vazirmatn, sans-serif" font-size="38" font-weight="600">محل تصویر محصول</text>
      </g>
      <g id="layer-title" data-name="نام محصول">
        <text x="540" y="1620" text-anchor="middle" fill="${theme.textPrimary}" font-family="Vazirmatn, sans-serif" font-size="64" font-weight="800">${escapeXml(product.name || 'نام محصول')}</text>
      </g>`
      : slideNum === 2
      ? `
      <g id="layer-photo-placeholder" data-name="قاب تصویر بالا">
        <rect x="96" y="140" width="888" height="740" rx="38" fill="${theme.surface}" stroke="${theme.border}" stroke-width="3" />
        <text x="540" y="520" text-anchor="middle" fill="${theme.textSecondary}" font-family="Vazirmatn, sans-serif" font-size="36" font-weight="600">محل تصویر محصول</text>
      </g>
      <g id="layer-title" data-name="نام و وزن محصول">
        <text x="540" y="990" text-anchor="middle" fill="${theme.textPrimary}" font-family="Vazirmatn, sans-serif" font-size="50" font-weight="800">${escapeXml(product.name || 'نام محصول')}</text>
        <text x="540" y="1062" text-anchor="middle" fill="${theme.textSecondary}" font-family="Vazirmatn, sans-serif" font-size="34" font-weight="600">${escapeXml(product.unitLabel || '')}</text>
      </g>
      <g id="layer-price-card" data-name="کارت قیمت">
        <rect x="96" y="1140" width="888" height="440" rx="38" fill="${theme.surfaceStrong}" stroke="${theme.border}" stroke-width="3" />
        ${
          discountPct
            ? `<text x="540" y="1225" text-anchor="middle" fill="${theme.accent}" font-family="Vazirmatn, sans-serif" font-size="34" font-weight="700">قیمت با ${toPersianDigits(discountPct)}٪ تخفیف</text>`
            : ''
        }
        <text x="540" y="1390" text-anchor="middle" fill="${theme.textPrimary}" font-family="Vazirmatn, sans-serif" font-size="118" font-weight="900">${escapeXml(formatToman(product.price))}</text>
        <text x="540" y="1485" text-anchor="middle" fill="${theme.accent}" font-family="Vazirmatn, sans-serif" font-size="42" font-weight="700">تومان</text>
      </g>`
      : `
      <g id="layer-photo-placeholder" data-name="قاب تصویر محصول">
        <rect x="96" y="140" width="888" height="820" rx="38" fill="${theme.surfaceStrong}" stroke="${theme.border}" stroke-width="3" />
        <text x="540" y="560" text-anchor="middle" fill="${theme.textSecondary}" font-family="Vazirmatn, sans-serif" font-size="36" font-weight="600">محل تصویر محصول</text>
      </g>
      <g id="layer-cta-copy" data-name="تیتر دعوت به سفارش">
        <text x="540" y="1110" text-anchor="middle" fill="${theme.textPrimary}" font-family="Vazirmatn, sans-serif" font-size="56" font-weight="800">${escapeXml(product.ctaHeadline || 'همین حالا گرم و تازه سفارش دهید')}</text>
        <text x="540" y="1195" text-anchor="middle" fill="${theme.textSecondary}" font-family="Vazirmatn, sans-serif" font-size="34" font-weight="500">${escapeXml(product.ctaSubtext || 'ارسال سریع و تازه تا درب منزل')}</text>
      </g>
      <g id="layer-order-button" data-name="دکمه سفارش آنلاین">
        <rect x="140" y="1320" width="800" height="164" rx="34" fill="${theme.accent}" />
        <text x="540" y="1418" text-anchor="middle" fill="${theme.accentText}" font-family="Vazirmatn, sans-serif" font-size="48" font-weight="800">${escapeXml(product.linkStickerLabel || 'سفارش آنلاین')}</text>
      </g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920">
    <g id="layer-background" data-name="پس‌زمینه رنگی">
      <rect x="0" y="0" width="1080" height="1920" fill="${theme.bgStart}" />
    </g>
    <g id="layer-outer-frame" data-name="قاب دور استوری">
      <rect x="44" y="44" width="992" height="1832" rx="38" fill="none" stroke="${theme.frameBorder}" stroke-width="4" />
    </g>
    ${bodyLayers}
  </svg>`;
}

function sanitizeSvgMarkup(rawSvg: string): string {
  return DOMPurify.sanitize(rawSvg, {
    USE_PROFILES: { svg: true },
    ADD_ATTR: ['data-name', 'viewBox', 'preserveAspectRatio'],
  });
}

function normalizeHexColor(input: string | null, fallback = '#292524'): string {
  if (!input) return fallback;
  const trimmed = input.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, a, b, c] = trimmed;
    return `#${a}${a}${b}${b}${c}${c}`;
  }
  return fallback;
}

export const EditableLayersDrawer: React.FC<EditableLayersDrawerProps> = ({
  open,
  onClose,
  product,
  palette,
}) => {
  const [sourceSlide, setSourceSlide] = useState<1 | 2 | 3>(1);
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [aiPrompt, setAiPrompt] = useState<string>('');
  const [includeProductPhoto, setIncludeProductPhoto] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const loadLocalSlide = useCallback(
    (slideNum: 1 | 2 | 3) => {
      setSourceSlide(slideNum);
      setErrorMessage(null);
      const raw = buildLocalSlideSvg(slideNum, product, palette);
      setSvgMarkup(sanitizeSvgMarkup(raw));
    },
    [product, palette]
  );

  useEffect(() => {
    if (open) {
      loadLocalSlide(sourceSlide);
      setAiPrompt(
        `پوستر استوری مینیمال و لایه‌ای برای «${product.name || 'نان و قهوه'}» با قاب تمیز و المان‌های نانوایی و کافه`
      );
    }
  }, [open, loadLocalSlide, sourceSlide, product.name]);

  // Mount sanitized SVG safely into preview container
  useEffect(() => {
    const el = svgContainerRef.current;
    if (!el) return;
    const clean = sanitizeSvgMarkup(svgMarkup);
    el.innerHTML = clean;
    const svgEl = el.querySelector('svg');
    if (svgEl) {
      svgEl.setAttribute('width', '100%');
      svgEl.setAttribute('height', '100%');
      svgEl.style.display = 'block';
    }
  }, [svgMarkup]);

  const { layers, textNodes } = useMemo(() => {
    if (!svgMarkup) return { layers: [] as ParsedLayer[], textNodes: [] as ParsedTextNode[] };
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitizeSvgMarkup(svgMarkup), 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return { layers: [] as ParsedLayer[], textNodes: [] as ParsedTextNode[] };

    const gNodes = Array.from(svg.children).filter(
      (node) => node.tagName.toLowerCase() === 'g'
    );
    const parsedLayers: ParsedLayer[] = gNodes.map((g, index) => {
      const id = g.getAttribute('id') || `layer-${index + 1}`;
      const label =
        g.getAttribute('data-name') ||
        g.getAttribute('aria-label') ||
        id.replace(/^layer-/, '').replace(/[-_]/g, ' ');
      const displayAttr = g.getAttribute('display');
      const styleAttr = g.getAttribute('style') || '';
      const visible = displayAttr !== 'none' && !styleAttr.includes('display: none');
      const firstShape = g.querySelector('rect, path, circle, ellipse, polygon, text');
      const fill = normalizeHexColor(
        firstShape?.getAttribute('fill') || firstShape?.getAttribute('stroke') || null
      );
      return { index, id, label, visible, fillColor: fill };
    });

    const tNodes = Array.from(svg.querySelectorAll('text'));
    const parsedTexts: ParsedTextNode[] = tNodes.map((t, index) => ({
      index,
      text: t.textContent || '',
      fillColor: normalizeHexColor(t.getAttribute('fill'), '#171715'),
    }));

    return { layers: parsedLayers, textNodes: parsedTexts };
  }, [svgMarkup]);

  const mutateSvg = (mutator: (svg: SVGSVGElement) => void) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(sanitizeSvgMarkup(svgMarkup), 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return;
    mutator(svg);
    const serialized = new XMLSerializer().serializeToString(svg);
    setSvgMarkup(sanitizeSvgMarkup(serialized));
  };

  const handleToggleLayer = (layerIdx: number) => {
    mutateSvg((svg) => {
      const gNodes = Array.from(svg.children).filter(
        (node) => node.tagName.toLowerCase() === 'g'
      );
      const target = gNodes[layerIdx];
      if (!target) return;
      const hidden = target.getAttribute('display') === 'none';
      if (hidden) {
        target.removeAttribute('display');
      } else {
        target.setAttribute('display', 'none');
      }
    });
  };

  const handleMoveLayer = (layerIdx: number, direction: -1 | 1) => {
    mutateSvg((svg) => {
      const gNodes = Array.from(svg.children).filter(
        (node) => node.tagName.toLowerCase() === 'g'
      );
      const targetIdx = layerIdx + direction;
      if (targetIdx < 0 || targetIdx >= gNodes.length) return;
      const current = gNodes[layerIdx];
      const sibling = gNodes[targetIdx];
      if (direction === -1) {
        svg.insertBefore(current, sibling);
      } else {
        svg.insertBefore(sibling, current);
      }
    });
  };

  const handleLayerColorChange = (layerIdx: number, color: string) => {
    mutateSvg((svg) => {
      const gNodes = Array.from(svg.children).filter(
        (node) => node.tagName.toLowerCase() === 'g'
      );
      const target = gNodes[layerIdx];
      if (!target) return;
      const shapes = target.querySelectorAll('rect, path, circle, ellipse, polygon');
      shapes.forEach((shape) => {
        const currentFill = shape.getAttribute('fill');
        if (currentFill && currentFill !== 'none') {
          shape.setAttribute('fill', color);
        } else if (shape.getAttribute('stroke') && shape.getAttribute('stroke') !== 'none') {
          shape.setAttribute('stroke', color);
        }
      });
    });
  };

  const handleTextChange = (textIdx: number, newText: string) => {
    mutateSvg((svg) => {
      const tNodes = Array.from(svg.querySelectorAll('text'));
      const target = tNodes[textIdx];
      if (!target) return;
      target.textContent = newText;
    });
  };

  const handleTextColorChange = (textIdx: number, color: string) => {
    mutateSvg((svg) => {
      const tNodes = Array.from(svg.querySelectorAll('text'));
      const target = tNodes[textIdx];
      if (!target) return;
      target.setAttribute('fill', color);
    });
  };

  const handleExportSvg = () => {
    const clean = sanitizeSvgMarkup(svgMarkup);
    const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeName = (product.name || 'story-layers').trim().replace(/\s+/g, '-').slice(0, 28);
    link.download = `${safeName}-editable-layers.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGenerateAiLayers = async () => {
    if (!aiPrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      let imageDataUrl: string | undefined;
      if (includeProductPhoto && product.imageUrl.startsWith('data:image/')) {
        imageDataUrl = product.imageUrl;
      }

      const res = await fetch('/api/layers/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt.trim(),
          aspectRatio: '9:16',
          imageDataUrl,
        }),
      });

      const data = (await res.json()) as { svg?: string; error?: string };
      if (!res.ok || !data.svg) {
        setErrorMessage(
          data.error || 'تولید لایه‌های هوشمند ناموفق بود. لطفاً تنظیمات کلید API را بررسی کنید.'
        );
        return;
      }

      setSvgMarkup(sanitizeSvgMarkup(data.svg));
    } catch {
      setErrorMessage('خطا در برقراری ارتباط با سرور برای ساخت لایه‌های قابل ویرایش.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ویرایشگر لایه‌های SVG"
      onClick={onClose}
    >
      <aside
        dir="rtl"
        className="flex h-full w-full max-w-[920px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-stone-900" />
            <div>
              <h2 className="text-base font-extrabold text-stone-900">
                ویرایشگر لایه‌های قابل ویرایش (SVG)
              </h2>
              <p className="text-xs text-stone-500">
                لایه‌ها را جابه‌جا یا مخفی کنید، متن و رنگ‌ها را تغییر دهید و خروجی برداری SVG بگیرید
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportSvg}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              دانلود فایل SVG
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
              aria-label="بستن"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Live Sanitized SVG Canvas */}
          <div className="flex flex-col items-center justify-start border-b border-stone-200 bg-[#F6F6F3] p-6 md:col-span-5 md:border-b-0 md:border-l">
            <div className="mb-4 flex w-full items-center justify-between gap-1 rounded-lg bg-stone-200/70 p-1">
              {([1, 2, 3] as const).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => loadLocalSlide(num)}
                  className={`h-8 flex-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    sourceSlide === num
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  اسلاید {toPersianDigits(num)}
                </button>
              ))}
            </div>

            <div className="aspect-[9/16] w-full max-w-[270px] overflow-hidden rounded-[18px] bg-white shadow-md ring-1 ring-black/10">
              <div ref={svgContainerRef} className="h-full w-full" />
            </div>
          </div>

          {/* Layer Controls + Text Editor + AI Generator */}
          <div className="flex flex-col gap-6 overflow-y-auto p-6 md:col-span-7">
            {/* AI Layered SVG Generation */}
            <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4">
              <div className="mb-2 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-stone-800" />
                <h3 className="text-xs font-bold text-stone-900">
                  ساخت طرح لایه‌ای جدید با مدل Nano Banana 3
                </h3>
              </div>
              <textarea
                rows={2}
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="طرح لایه‌ای مورد نظر خود را توضیح دهید..."
                className="w-full resize-none rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs leading-6 text-stone-900 outline-none focus:border-stone-900"
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <label className="flex cursor-pointer items-center gap-2 text-[11px] font-medium text-stone-600">
                  <input
                    type="checkbox"
                    checked={includeProductPhoto}
                    onChange={(e) => setIncludeProductPhoto(e.target.checked)}
                    className="h-3.5 w-3.5 accent-stone-900"
                  />
                  ارسال تصویر بارگذاری‌شده به‌عنوان مرجع
                </label>

                <button
                  type="button"
                  onClick={handleGenerateAiLayers}
                  disabled={isGenerating || !aiPrompt.trim()}
                  className="flex h-9 items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-50 whitespace-nowrap"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      در حال ساخت لایه‌ها...
                    </>
                  ) : (
                    'ساخت لایه‌های SVG'
                  )}
                </button>
              </div>
              {errorMessage && (
                <p className="mt-2.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-[11px] leading-5 text-red-700">
                  {errorMessage}
                </p>
              )}
            </div>

            {/* <g> Layers List */}
            <div>
              <div className="mb-2.5 flex items-center gap-1.5">
                <Palette className="h-4 w-4 text-stone-700" />
                <h3 className="text-xs font-bold text-stone-900">
                  لایه‌ها ({toPersianDigits(layers.length)})
                </h3>
              </div>
              <div className="divide-y divide-stone-200 rounded-xl border border-stone-200">
                {layers.map((layer) => (
                  <div
                    key={`${layer.id}-${layer.index}`}
                    className="flex items-center justify-between gap-2 px-3 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleLayer(layer.index)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        aria-label={layer.visible ? 'مخفی کردن لایه' : 'نمایش لایه'}
                      >
                        {layer.visible ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4 opacity-45" />
                        )}
                      </button>
                      <span
                        className={`truncate text-xs font-semibold ${
                          layer.visible ? 'text-stone-900' : 'text-stone-400 line-through'
                        }`}
                      >
                        {layer.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={layer.fillColor}
                        onChange={(e) =>
                          handleLayerColorChange(layer.index, e.target.value)
                        }
                        title="تغییر رنگ لایه"
                        className="h-7 w-7 cursor-pointer rounded border border-stone-200 bg-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => handleMoveLayer(layer.index, -1)}
                        disabled={layer.index === 0}
                        className="flex h-7 w-7 items-center justify-center rounded border border-stone-200 text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                        aria-label="انتقال به عقب"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveLayer(layer.index, 1)}
                        disabled={layer.index === layers.length - 1}
                        className="flex h-7 w-7 items-center justify-center rounded border border-stone-200 text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                        aria-label="انتقال به جلو"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {layers.length === 0 && (
                  <p className="p-4 text-center text-xs text-stone-500">
                    لایه قابل تفکیکی یافت نشد.
                  </p>
                )}
              </div>
            </div>

            {/* Live <text> Editor */}
            {textNodes.length > 0 && (
              <div>
                <div className="mb-2.5 flex items-center gap-1.5">
                  <TypeIcon className="h-4 w-4 text-stone-700" />
                  <h3 className="text-xs font-bold text-stone-900">
                    ویرایش زنده متن‌ها ({toPersianDigits(textNodes.length)})
                  </h3>
                </div>
                <div className="space-y-2">
                  {textNodes.map((node) => (
                    <div key={node.index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={node.text}
                        onChange={(e) => handleTextChange(node.index, e.target.value)}
                        className="h-9 flex-1 rounded-lg border border-stone-200 bg-white px-3 text-xs font-medium text-stone-900 outline-none focus:border-stone-900"
                      />
                      <input
                        type="color"
                        value={node.fillColor}
                        onChange={(e) =>
                          handleTextColorChange(node.index, e.target.value)
                        }
                        title="رنگ متن"
                        className="h-9 w-9 shrink-0 cursor-pointer rounded-lg border border-stone-200 bg-transparent p-0.5"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
