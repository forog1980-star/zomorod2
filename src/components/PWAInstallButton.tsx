import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'toolbar' | 'mobile';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [guideOpen, setGuideOpen] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'unavailable') {
        setGuideOpen(true);
      }
      return;
    }
    setGuideOpen(true);
  };

  const buttonClass =
    variant === 'header'
      ? 'flex h-10 items-center gap-1.5 rounded-lg bg-[#B8794B] px-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#A1653A] whitespace-nowrap shrink-0 sm:px-3.5'
      : variant === 'mobile'
      ? 'flex h-8 items-center gap-1.5 rounded-md bg-[#B8794B] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#A1653A] whitespace-nowrap shrink-0'
      : 'flex h-8 items-center gap-1.5 rounded-lg bg-[#B8794B] px-3 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#A1653A] whitespace-nowrap shrink-0';

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        className={buttonClass}
      >
        <Smartphone className="h-3.5 w-3.5 shrink-0" />
        <span className="sm:hidden">نصب اپ</span>
        <span className="hidden sm:inline">نصب اپ گوشی</span>
      </button>

      {guideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="راهنمای نصب اپلیکیشن کافه بیکری زمرد"
          onClick={() => setGuideOpen(false)}
        >
          <div
            dir="rtl"
            className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-[#DDD4C8] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#174C3C] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Smartphone className="h-5 w-5 text-[#DCE8DF]" />
                <div>
                  <h2 className="text-sm font-extrabold">
                    نصب اپلیکیشن کافه بیکری زمرد
                  </h2>
                  <p className="text-[11px] text-white/80">
                    اجرای تمام‌صفحه روی موبایل و دسکتاپ (حتی آفلاین)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                aria-label="بستن"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-xs leading-relaxed text-[#49382F]">
              {isIOS ? (
                <div className="space-y-2.5 rounded-xl border border-[#E2DCD3] bg-[#F7F4EF] p-3.5">
                  <p className="font-bold text-[#174C3C]">
                    نصب روی آیفون و آیپد (مرورگر Safari):
                  </p>
                  <ol className="list-decimal space-y-1.5 pr-4 text-[#49382F]">
                    <li>
                      در نوار پایین مرورگر Safari روی دکمه اشتراک‌گذاری{' '}
                      <span className="inline-flex items-center gap-0.5 font-bold text-[#174C3C]">
                        <Share className="inline h-3.5 w-3.5" /> Share
                      </span>{' '}
                      بزنید.
                    </li>
                    <li>
                      به پایین اسکرول کنید و گزینه{' '}
                      <strong className="text-[#174C3C]">
                        Add to Home Screen
                      </strong>{' '}
                      را انتخاب کنید.
                    </li>
                    <li>
                      در بالا روی <strong>Add</strong> بزنید تا آیکون زمرد روی صفحه اصلی گوشی قرار بگیرد.
                    </li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-2.5 rounded-xl border border-[#E2DCD3] bg-[#F7F4EF] p-3.5">
                  <p className="font-bold text-[#174C3C]">
                    نصب روی اندروید (Chrome) و کامپیوتر:
                  </p>
                  <ol className="list-decimal space-y-1.5 pr-4 text-[#49382F]">
                    <li>
                      برنامه را در مرورگر <strong>Google Chrome</strong> باز کنید.
                    </li>
                    <li>
                      در گوشی، روی منوی سه‌نقطه (⋮) بالا بزنید و گزینه{' '}
                      <strong className="text-[#174C3C]">
                        Install app / Add to Home screen
                      </strong>{' '}
                      را انتخاب کنید.
                    </li>
                    <li>
                      در کامپیوتر، روی آیکون{' '}
                      <span className="inline-flex items-center gap-0.5 font-bold text-[#174C3C]">
                        <Download className="inline h-3.5 w-3.5" /> نصب
                      </span>{' '}
                      در سمت راست نوار آدرس کروم کلیک کنید.
                    </li>
                  </ol>
                </div>
              )}

              <p className="text-[11px] text-[#73685E]">
                پس از نصب، استوری‌ساز مانند یک اپلیکیشن مستقل بدون نوار مرورگر باز می‌شود و در صورت قطع اینترنت نیز قابل استفاده است.
              </p>

              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="h-9 w-full rounded-lg bg-[#174C3C] text-xs font-bold text-white transition-colors hover:bg-[#113B2E]"
              >
                متوجه شدم
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
