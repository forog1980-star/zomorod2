import QRCode from 'qrcode';
import {
  ComputedSlideTheme,
  ComputedStoryPalette,
  LayerVisibilityConfig,
  SlideImageTransform,
  StoryProduct,
} from '../types/story';
import { DEFAULT_SLIDE_TRANSFORM } from '../data/presets';
import { getSlideTheme } from './colorExtractor';
import {
  calculateDiscountPercent,
  formatToman,
  getSafeHttpUrl,
  toPersianDigits,
} from './persian';

const STORY_WIDTH = 1080;
const STORY_HEIGHT = 1920;

const DEFAULT_VISIBILITY: LayerVisibilityConfig = {
  background: true,
  frame: true,
  photo: true,
  text: true,
  priceOrButton: true,
};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function imageUrlToDataUrl(src: string): Promise<string | null> {
  if (!src) return null;
  if (src.startsWith('data:image/')) return src;
  const img = await loadImage(src);
  if (!img) return null;
  try {
    const maxDim = 1080;
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.88);
  } catch {
    return null;
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  t: SlideImageTransform
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();

  const imgRatio = img.width / img.height;
  const boxRatio = w / h;

  let drawW = w;
  let drawH = h;
  if (imgRatio > boxRatio) {
    drawH = h * t.zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = w * t.zoom;
    drawH = drawW / imgRatio;
  }

  const shiftX = (t.offsetX / 100) * w * 0.55;
  const shiftY = (t.offsetY / 100) * h * 0.55;
  const drawX = x + (w - drawW) / 2 + shiftX;
  const drawY = y + (h - drawH) / 2 + shiftY;

  ctx.filter = `brightness(${t.brightness}%) contrast(${t.contrast}%)`;
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.filter = 'none';
  ctx.restore();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 4
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const lines = wrapLines(ctx, text, maxWidth, maxLines);
  lines.forEach((line, i) => {
    ctx.fillText(line, x, y + i * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function drawBackgroundAndFrame(
  ctx: CanvasRenderingContext2D,
  theme: ComputedSlideTheme,
  visibility: LayerVisibilityConfig
) {
  if (visibility.background) {
    const grad = ctx.createLinearGradient(0, 0, STORY_WIDTH * 0.35, STORY_HEIGHT);
    grad.addColorStop(0, theme.bgStart);
    grad.addColorStop(1, theme.bgEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, STORY_WIDTH, STORY_HEIGHT);

    ctx.save();
    const radial = ctx.createRadialGradient(
      STORY_WIDTH * 0.8,
      STORY_HEIGHT * 0.14,
      40,
      STORY_WIDTH * 0.8,
      STORY_HEIGHT * 0.14,
      720
    );
    radial.addColorStop(
      0,
      theme.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.36)'
    );
    radial.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, STORY_WIDTH, STORY_HEIGHT);
    ctx.restore();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, STORY_WIDTH, STORY_HEIGHT);
  }

  if (visibility.frame) {
    ctx.save();
    ctx.strokeStyle = theme.frameBorder;
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 44, 44, STORY_WIDTH - 88, STORY_HEIGHT - 88, 38);
    ctx.stroke();
    ctx.restore();
  }
}

export async function renderSlideToCanvas(
  slideNumber: 1 | 2 | 3,
  product: StoryProduct,
  theme: ComputedSlideTheme,
  visibility: LayerVisibilityConfig = DEFAULT_VISIBILITY
): Promise<HTMLCanvasElement> {
  if (typeof document !== 'undefined' && document.fonts) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = STORY_WIDTH;
  canvas.height = STORY_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const productImg = await loadImage(product.imageUrl);
  const t = product.slideTransforms?.[slideNumber] ?? DEFAULT_SLIDE_TRANSFORM;
  const imgRadius = Math.round(Math.max(0, Math.min(36, t.radius)) * 2.8);

  const onlyPhotoVisible =
    visibility.photo &&
    !visibility.background &&
    !visibility.frame &&
    !visibility.text &&
    !visibility.priceOrButton;

  if (onlyPhotoVisible && productImg) {
    drawCoverImage(ctx, productImg, 0, 0, STORY_WIDTH, STORY_HEIGHT, 0, t);
    return canvas;
  }

  drawBackgroundAndFrame(ctx, theme, visibility);

  // SLIDE 1
  if (slideNumber === 1) {
    const imgX = 96;
    const imgY = 140;
    const imgW = STORY_WIDTH - 192;
    const imgH = 1360;

    if (visibility.photo) {
      if (productImg) {
        drawCoverImage(ctx, productImg, imgX, imgY, imgW, imgH, imgRadius, t);
        ctx.save();
        ctx.strokeStyle = theme.border;
        ctx.lineWidth = 2;
        drawRoundedRect(ctx, imgX, imgY, imgW, imgH, imgRadius);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.save();
        ctx.fillStyle = theme.surface;
        drawRoundedRect(ctx, imgX, imgY, imgW, imgH, imgRadius);
        ctx.fill();
        ctx.restore();
      }
    }

    if (visibility.text) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = theme.textPrimary;
      ctx.font =
        product.visualStyle === 'bold'
          ? '400 88px Lalezar, Vazirmatn, sans-serif'
          : '800 68px Vazirmatn, sans-serif';
      drawWrappedText(
        ctx,
        product.name || 'نام محصول شما',
        STORY_WIDTH / 2,
        imgY + imgH + 92,
        STORY_WIDTH - 200,
        product.visualStyle === 'bold' ? 98 : 90,
        2
      );
      ctx.restore();
    }
  }

  // SLIDE 2
  if (slideNumber === 2) {
    const validSpecs = product.showSpecs
      ? product.specs.filter((s) => s.label.trim() || s.value.trim()).slice(0, 4)
      : [];

    const imgX = 96;
    const imgY = 140;
    const imgW = STORY_WIDTH - 192;
    const imgH = validSpecs.length > 0 ? 600 : 790;

    if (visibility.photo && productImg) {
      drawCoverImage(ctx, productImg, imgX, imgY, imgW, imgH, imgRadius, t);
      ctx.save();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, imgX, imgY, imgW, imgH, imgRadius);
      ctx.stroke();
      ctx.restore();
    }

    const titleY = imgY + imgH + 74;
    let afterTitleY = titleY + 68;
    if (visibility.text) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = theme.textPrimary;
      ctx.font = '800 50px Vazirmatn, sans-serif';
      afterTitleY = drawWrappedText(
        ctx,
        product.name || 'نام محصول شما',
        STORY_WIDTH / 2,
        titleY,
        STORY_WIDTH - 200,
        68,
        2
      );

      if (product.unitLabel.trim()) {
        ctx.fillStyle = theme.textSecondary;
        ctx.font = '600 34px Vazirmatn, sans-serif';
        ctx.fillText(product.unitLabel, STORY_WIDTH / 2, afterTitleY + 18);
      }
      ctx.restore();
    }

    if (visibility.priceOrButton) {
      const priceBoxX = 96;
      const priceBoxW = STORY_WIDTH - 192;
      const priceBoxY = afterTitleY + (product.unitLabel.trim() ? 98 : 48);
      const hasPriceNote = Boolean(product.priceNote.trim());
      const discountPct = calculateDiscountPercent(product.price, product.originalPrice);
      const priceBoxH = hasPriceNote ? 460 : 410;

      ctx.save();
      ctx.fillStyle = theme.surfaceStrong;
      drawRoundedRect(ctx, priceBoxX, priceBoxY, priceBoxW, priceBoxH, 38);
      ctx.fill();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (discountPct) {
        ctx.fillStyle = theme.accent;
        ctx.font = '700 34px Vazirmatn, sans-serif';
        ctx.fillText(
          `قیمت با ${toPersianDigits(discountPct)}٪ تخفیف`,
          STORY_WIDTH / 2,
          priceBoxY + 72
        );
      }

      if (discountPct && product.originalPrice) {
        const oldText = `${formatToman(product.originalPrice)} تومان`;
        ctx.fillStyle = theme.textSecondary;
        ctx.font = '500 40px Vazirmatn, sans-serif';
        ctx.fillText(oldText, STORY_WIDTH / 2, priceBoxY + 134);
        const metrics = ctx.measureText(oldText);
        ctx.strokeStyle = theme.textSecondary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(STORY_WIDTH / 2 - metrics.width / 2 - 12, priceBoxY + 134);
        ctx.lineTo(STORY_WIDTH / 2 + metrics.width / 2 + 12, priceBoxY + 134);
        ctx.stroke();
      }

      const formattedPrice = formatToman(product.price);
      ctx.fillStyle = theme.textPrimary;
      ctx.font =
        product.visualStyle === 'bold'
          ? '400 138px Lalezar, Vazirmatn, sans-serif'
          : '900 124px Vazirmatn, sans-serif';
      ctx.fillText(
        formattedPrice,
        STORY_WIDTH / 2,
        discountPct ? priceBoxY + 244 : priceBoxY + 186
      );

      ctx.fillStyle = theme.accent;
      ctx.font = '700 42px Vazirmatn, sans-serif';
      ctx.fillText(
        'تومان',
        STORY_WIDTH / 2,
        discountPct ? priceBoxY + 334 : priceBoxY + 290
      );

      if (hasPriceNote) {
        ctx.fillStyle = theme.textSecondary;
        ctx.font = '400 28px Vazirmatn, sans-serif';
        ctx.fillText(product.priceNote, STORY_WIDTH / 2, priceBoxY + 404);
      }
      ctx.restore();

      if (validSpecs.length > 0) {
        const listTop = priceBoxY + priceBoxH + 56;
        const rowH = 92;
        ctx.save();
        ctx.direction = 'rtl';
        ctx.textBaseline = 'middle';

        validSpecs.forEach((spec, idx) => {
          const y = listTop + idx * rowH;
          ctx.strokeStyle = theme.border;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(96, y);
          ctx.lineTo(STORY_WIDTH - 96, y);
          ctx.stroke();

          ctx.textAlign = 'right';
          ctx.fillStyle = theme.textSecondary;
          ctx.font = '500 30px Vazirmatn, sans-serif';
          ctx.fillText(spec.label || 'ویژگی', STORY_WIDTH - 96, y + rowH / 2);

          ctx.textAlign = 'left';
          ctx.fillStyle = theme.textPrimary;
          ctx.font = '700 32px Vazirmatn, sans-serif';
          ctx.fillText(spec.value || '—', 96, y + rowH / 2);
        });
        ctx.restore();
      }
    }
  }

  // SLIDE 3
  if (slideNumber === 3) {
    const imgX = 96;
    const imgY = 140;
    const imgW = STORY_WIDTH - 192;
    const imgH = product.showQrCode ? 680 : 860;

    if (visibility.photo && productImg) {
      drawCoverImage(ctx, productImg, imgX, imgY, imgW, imgH, imgRadius, t);
      ctx.save();
      ctx.strokeStyle = theme.border;
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, imgX, imgY, imgW, imgH, imgRadius);
      ctx.stroke();
      ctx.restore();
    }

    const ctaY = imgY + imgH + 92;
    let afterCtaTitle = ctaY + 84;
    if (visibility.text) {
      ctx.save();
      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = theme.textPrimary;
      ctx.font =
        product.visualStyle === 'bold'
          ? '400 84px Lalezar, Vazirmatn, sans-serif'
          : '800 62px Vazirmatn, sans-serif';
      afterCtaTitle = drawWrappedText(
        ctx,
        product.ctaHeadline || 'همین حالا گرم و تازه سفارش دهید',
        STORY_WIDTH / 2,
        ctaY,
        STORY_WIDTH - 200,
        product.visualStyle === 'bold' ? 92 : 84,
        2
      );

      if (product.ctaSubtext.trim()) {
        ctx.fillStyle = theme.textSecondary;
        ctx.font = '400 34px Vazirmatn, sans-serif';
        drawWrappedText(
          ctx,
          product.ctaSubtext,
          STORY_WIDTH / 2,
          afterCtaTitle + 28,
          STORY_WIDTH - 210,
          52,
          2
        );
      }
      ctx.restore();
    }

    if (visibility.priceOrButton) {
      const btnY = product.showQrCode ? afterCtaTitle + 184 : afterCtaTitle + 210;
      const btnX = 116;
      const btnW = STORY_WIDTH - 232;
      const btnH = 160;

      ctx.save();
      ctx.fillStyle = theme.accent;
      drawRoundedRect(ctx, btnX, btnY, btnW, btnH, 34);
      ctx.fill();

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = theme.accentText;
      ctx.font = '800 48px Vazirmatn, sans-serif';
      ctx.fillText(
        product.linkStickerLabel || 'سفارش آنلاین',
        STORY_WIDTH / 2,
        btnY + btnH / 2
      );
      ctx.restore();

      if (product.showQrCode) {
        const qrRowY = btnY + btnH + 64;
        try {
          const qrTarget = getSafeHttpUrl(product.buyUrl) ?? 'https://nanoghahveh.ir';
          const qrDataUrl = await QRCode.toDataURL(qrTarget, {
            width: 220,
            margin: 1,
            color: {
              dark: '#171715',
              light: '#FFFFFF',
            },
          });
          const qrImg = await loadImage(qrDataUrl);

          ctx.save();
          ctx.fillStyle = theme.surface;
          drawRoundedRect(ctx, 96, qrRowY, STORY_WIDTH - 192, 240, 32);
          ctx.fill();
          ctx.strokeStyle = theme.border;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          drawRoundedRect(ctx, 126, qrRowY + 25, 190, 190, 20);
          ctx.fill();

          if (qrImg) {
            ctx.drawImage(qrImg, 136, qrRowY + 35, 170, 170);
          }

          ctx.direction = 'rtl';
          ctx.textAlign = 'right';
          ctx.textBaseline = 'top';
          ctx.fillStyle = theme.textPrimary;
          ctx.font = '700 34px Vazirmatn, sans-serif';
          ctx.fillText('اسکن سریع برای سفارش', STORY_WIDTH - 132, qrRowY + 48);

          if (product.deliveryNote.trim()) {
            ctx.fillStyle = theme.textSecondary;
            ctx.font = '400 26px Vazirmatn, sans-serif';
            drawWrappedText(
              ctx,
              product.deliveryNote,
              STORY_WIDTH - 132,
              qrRowY + 106,
              STORY_WIDTH - 480,
              42,
              2
            );
          }
          ctx.restore();
        } catch {
          // Ignore QR generation issues
        }
      }
    }
  }

  return canvas;
}

export async function downloadSlidePng(
  slideNumber: 1 | 2 | 3,
  product: StoryProduct,
  palette: ComputedStoryPalette,
  visibility?: LayerVisibilityConfig
): Promise<void> {
  const theme = getSlideTheme(palette, slideNumber);
  const canvas = await renderSlideToCanvas(slideNumber, product, theme, visibility);
  const dataUrl = canvas.toDataURL('image/png');
  const safeName = (product.name || 'story')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 28);
  const slideNames: Record<1 | 2 | 3, string> = {
    1: 'slide-1-intro',
    2: 'slide-2-price',
    3: 'slide-3-link',
  };

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${safeName}-${slideNames[slideNumber]}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadAllSlidesPng(
  product: StoryProduct,
  palette: ComputedStoryPalette
): Promise<void> {
  const slides: Array<1 | 2 | 3> = [1, 2, 3];
  for (const slideNum of slides) {
    await downloadSlidePng(slideNum, product, palette);
    await new Promise((r) => setTimeout(r, 260));
  }
}
