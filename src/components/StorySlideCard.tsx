import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Coffee, ExternalLink, ImageOff } from 'lucide-react';
import { ComputedSlideTheme, StoryProduct } from '../types/story';
import {
  calculateDiscountPercent,
  formatToman,
  getSafeHttpUrl,
  toPersianDigits,
} from '../utils/persian';

interface StorySlideCardProps {
  slideNumber: 1 | 2 | 3;
  product: StoryProduct;
  theme: ComputedSlideTheme;
  compact?: boolean;
}

export const StorySlideCard: React.FC<StorySlideCardProps> = ({
  slideNumber,
  product,
  theme,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    setImgError(false);
  }, [product.imageUrl]);

  useEffect(() => {
    let active = true;
    if (slideNumber === 3 && product.showQrCode) {
      const target = getSafeHttpUrl(product.buyUrl) ?? 'https://nanoghahveh.ir';
      QRCode.toDataURL(target, {
        width: 180,
        margin: 1,
        color: {
          dark: '#171715',
          light: '#FFFFFF',
        },
      })
        .then((url) => {
          if (active) setQrDataUrl(url);
        })
        .catch(() => {
          if (active) setQrDataUrl('');
        });
    } else {
      setQrDataUrl('');
    }
    return () => {
      active = false;
    };
  }, [slideNumber, product.showQrCode, product.buyUrl]);

  const discountPct = calculateDiscountPercent(product.price, product.originalPrice);
  const validSpecs = product.showSpecs
    ? product.specs.filter((s) => s.label.trim() || s.value.trim()).slice(0, 4)
    : [];

  const safeBuyUrl = getSafeHttpUrl(product.buyUrl);
  const isBold = product.visualStyle === 'bold';
  const isMinimal = product.visualStyle === 'minimal';

  const imgStyle: React.CSSProperties = {
    transform: `scale(${product.imageZoom}) translateY(${product.imageOffsetY * 0.4}%)`,
  };

  const renderFallbackArt = () => (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
      style={{ backgroundColor: theme.surface, color: theme.textSecondary }}
    >
      {product.imageUrl ? (
        <ImageOff className="h-7 w-7 opacity-60" />
      ) : (
        <Coffee className="h-7 w-7 opacity-60" />
      )}
      <span className="text-[11px] font-medium">
        {product.imageUrl ? 'تصویر بارگذاری نشد' : 'عکس محصول را بارگذاری کنید'}
      </span>
    </div>
  );

  return (
    <div
      dir="rtl"
      className="relative aspect-[9/16] w-full overflow-hidden select-none transition-colors duration-200"
      style={{
        background: `linear-gradient(155deg, ${theme.bgStart} 0%, ${theme.bgEnd} 100%)`,
        color: theme.textPrimary,
      }}
    >
      {/* Subtle tonal glow */}
      <div
        className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full"
        style={{
          background: theme.isDark
            ? 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 70%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Single clean outer frame kept across all slides */}
      <div
        className="pointer-events-none absolute inset-[4%] rounded-[14px]"
        style={{ border: `1.5px solid ${theme.frameBorder}` }}
      />

      {/* Main Content Container — zero extra top/bottom headers or footers */}
      <div
        className={`relative flex h-full flex-col ${
          compact ? 'px-[8.5%] py-[9%]' : 'px-[9%] py-[9.5%]'
        }`}
      >
        {/* ============================================================
            SLIDE 1: فقط عکس بزرگ محصول و اسم آن
           ============================================================ */}
        {slideNumber === 1 && (
          <div className="flex flex-1 flex-col items-center justify-between gap-[5%]">
            <div
              className={`relative w-full flex-1 overflow-hidden ${
                isMinimal ? 'rounded-[10px]' : 'rounded-[14px]'
              }`}
              style={{ border: `1px solid ${theme.border}` }}
            >
              {product.imageUrl && !imgError ? (
                <img
                  src={product.imageUrl}
                  alt={product.name || 'تصویر محصول'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-150"
                  style={imgStyle}
                />
              ) : (
                renderFallbackArt()
              )}
            </div>

            <div className="w-full pt-1 pb-1 text-center">
              <h3
                className={`leading-[1.32] text-balance ${
                  isBold
                    ? 'font-display-fa text-[23px] sm:text-[26px]'
                    : 'text-[18px] font-extrabold sm:text-[20px]'
                }`}
              >
                {product.name || 'نام محصول شما'}
              </h3>
            </div>
          </div>
        )}

        {/* ============================================================
            SLIDE 2: عکس بزرگ بالا وسط، نام و واحد، قیمت شفاف (زمینه متضاد)
           ============================================================ */}
        {slideNumber === 2 && (
          <div className="flex flex-1 flex-col items-center justify-between gap-[4.5%]">
            {/* Large centered photo at top */}
            <div
              className={`relative w-full overflow-hidden ${
                validSpecs.length > 0 ? 'aspect-[16/10.5]' : 'aspect-[4/3.6]'
              } ${isMinimal ? 'rounded-[10px]' : 'rounded-[14px]'}`}
              style={{ border: `1px solid ${theme.border}` }}
            >
              {product.imageUrl && !imgError ? (
                <img
                  src={product.imageUrl}
                  alt={product.name || 'تصویر محصول'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                  style={imgStyle}
                />
              ) : (
                renderFallbackArt()
              )}
            </div>

            {/* Compact product title + unit box */}
            <div className="w-full text-center">
              <h3 className="line-clamp-2 text-[13.5px] font-extrabold leading-snug text-balance sm:text-[15px]">
                {product.name || 'نام محصول شما'}
              </h3>
              {product.unitLabel && (
                <p
                  className="mt-1 text-[10.5px] font-semibold sm:text-[11px]"
                  style={{ color: theme.textSecondary }}
                >
                  {product.unitLabel}
                </p>
              )}
            </div>

            {/* Uncluttered Price Block */}
            <div
              className="flex w-full flex-col items-center justify-center rounded-[14px] px-4 py-4 text-center"
              style={{
                backgroundColor: theme.surfaceStrong,
                border: `1px solid ${theme.border}`,
              }}
            >
              {discountPct && (
                <span
                  className="text-[10px] font-bold sm:text-[11px]"
                  style={{ color: theme.accent }}
                >
                  قیمت با {toPersianDigits(discountPct)}٪ تخفیف
                </span>
              )}

              {discountPct && product.originalPrice && (
                <span
                  className="tabular-fa mt-1 text-[11.5px] font-medium line-through opacity-70"
                  style={{ color: theme.textSecondary }}
                >
                  {formatToman(product.originalPrice)} تومان
                </span>
              )}

              <div
                className={`tabular-fa mt-1 leading-none tracking-tight ${
                  isBold
                    ? 'font-display-fa text-[36px] sm:text-[42px]'
                    : 'text-[31px] font-black sm:text-[36px]'
                }`}
              >
                {formatToman(product.price)}
              </div>

              <span
                className="mt-1.5 text-[11px] font-bold sm:text-[12px]"
                style={{ color: theme.accent }}
              >
                تومان
              </span>

              {product.priceNote.trim() && (
                <p
                  className="mt-2 line-clamp-2 text-[9px] leading-relaxed sm:text-[9.5px]"
                  style={{ color: theme.textSecondary }}
                >
                  {product.priceNote}
                </p>
              )}
            </div>

            {/* Optional Technical Specs — only shown when user enables them */}
            {validSpecs.length > 0 && (
              <div className="w-full pt-1">
                {validSpecs.map((spec) => (
                  <div
                    key={spec.id}
                    className="flex items-center justify-between gap-2 py-1.5 text-[9.5px] sm:text-[10.5px]"
                    style={{ borderTop: `1px solid ${theme.border}` }}
                  >
                    <span
                      className="shrink-0 font-medium"
                      style={{ color: theme.textSecondary }}
                    >
                      {spec.label || 'ویژگی'}
                    </span>
                    <span className="tabular-fa truncate text-left font-bold">
                      {spec.value || '—'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            SLIDE 3: عکس وسط (بدون قیمت)، دعوت به سفارش، دکمه سفارش آنلاین کلیک‌پذیر و QR اختیاری
           ============================================================ */}
        {slideNumber === 3 && (
          <div className="flex flex-1 flex-col items-center justify-between gap-[5%]">
            {/* Clean centered photo — no price or text overlaid */}
            <div
              className={`relative w-full overflow-hidden ${
                product.showQrCode ? 'aspect-[16/11]' : 'aspect-[4/3.8]'
              } ${isMinimal ? 'rounded-[10px]' : 'rounded-[14px]'}`}
              style={{ border: `1px solid ${theme.border}` }}
            >
              {product.imageUrl && !imgError ? (
                <img
                  src={product.imageUrl}
                  alt={product.name || 'تصویر محصول'}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                  style={imgStyle}
                />
              ) : (
                renderFallbackArt()
              )}
            </div>

            {/* CTA Headline & Delivery Copy */}
            <div className="w-full px-1 text-center">
              <h3
                className={`leading-[1.35] text-balance ${
                  isBold
                    ? 'font-display-fa text-[21px] sm:text-[24px]'
                    : 'text-[16.5px] font-extrabold sm:text-[18px]'
                }`}
              >
                {product.ctaHeadline || 'همین حالا گرم و تازه سفارش دهید'}
              </h3>
              {product.ctaSubtext.trim() && (
                <p
                  className="mt-1.5 line-clamp-2 text-[10px] leading-relaxed sm:text-[11px]"
                  style={{ color: theme.textSecondary }}
                >
                  {product.ctaSubtext}
                </p>
              )}
            </div>

            {/* Clickable Order Button — NO raw URL printed underneath */}
            <div className="w-full">
              {safeBuyUrl ? (
                <a
                  href={safeBuyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full items-center justify-center gap-2 rounded-[12px] px-4 py-3.5 text-center transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.accentText,
                  }}
                >
                  <ExternalLink className="h-4 w-4 shrink-0" />
                  <span className="truncate text-[13px] font-extrabold sm:text-[14px]">
                    {product.linkStickerLabel || 'سفارش آنلاین'}
                  </span>
                </a>
              ) : (
                <div
                  className="flex w-full items-center justify-center gap-2 rounded-[12px] px-4 py-3.5 text-center"
                  style={{
                    backgroundColor: theme.accent,
                    color: theme.accentText,
                  }}
                >
                  <ExternalLink className="h-4 w-4 shrink-0" />
                  <span className="truncate text-[13px] font-extrabold sm:text-[14px]">
                    {product.linkStickerLabel || 'سفارش آنلاین'}
                  </span>
                </div>
              )}
            </div>

            {/* Optional QR Code — only shown when enabled */}
            {product.showQrCode && (
              <div
                className="flex w-full items-center justify-between gap-3 rounded-[12px] p-2.5"
                style={{
                  backgroundColor: theme.surface,
                  border: `1px solid ${theme.border}`,
                }}
              >
                <div className="min-w-0 flex-1 text-right">
                  <p className="text-[10px] font-bold sm:text-[10.5px]">
                    اسکن سریع برای سفارش
                  </p>
                  {product.deliveryNote.trim() && (
                    <p
                      className="mt-0.5 line-clamp-2 text-[8.5px] leading-relaxed"
                      style={{ color: theme.textSecondary }}
                    >
                      {product.deliveryNote}
                    </p>
                  )}
                </div>
                <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[8px] bg-white p-1">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="کد QR لینک خرید"
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <div className="h-full w-full rounded bg-stone-200" />
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
