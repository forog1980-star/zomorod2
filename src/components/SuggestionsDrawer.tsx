import React from 'react';
import { ArrowUpLeft, X } from 'lucide-react';
import { BAKERY_SUGGESTIONS, CATEGORY_LABELS } from '../data/presets';

interface SuggestionsDrawerProps {
  open: boolean;
  onClose: () => void;
  onApplyPreset: (presetId: string) => void;
}

export const SuggestionsDrawer: React.FC<SuggestionsDrawerProps> = ({
  open,
  onClose,
  onApplyPreset,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="پیشنهادهای تخصصی استوری برای کافه و نانوایی"
      onClick={onClose}
    >
      <aside
        dir="rtl"
        className="flex h-full w-full max-w-[560px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-stone-900">
              پیشنهادهای چیدمان استوری برای کافه و نانوایی شما
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              راهنمای کاربردی برای معرفی نان، کیک و نوشیدنی‌های گرم و سرد در ۳ اسلاید پیوسته
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
            aria-label="بستن"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="mb-6 border-b border-stone-200 pb-5">
            <h3 className="text-sm font-bold text-stone-900">
              چرا ساختار ۳ اسلایده برای فروش نان و کافه بهترین نتیجه را می‌دهد؟
            </h3>
            <p className="mt-2 text-xs leading-6 text-stone-600">
              مخاطب در اسلاید اول فقط با تصویر اشتهاآور و رنگ هماهنگ با محصول متوقف می‌شود؛ در
              اسلاید دوم با دیدن شفاف قیمت و مشخصات (مثل زمان تخمیر نان، نوع دانه قهوه یا وزن
              برش کیک) اعتماد می‌کند؛ و در اسلاید سوم بدون گشتن در پیج، مستقیم از طریق لینک یا
              کد QR سفارش می‌دهد.
            </p>
          </div>

          <div className="divide-y divide-stone-200">
            {BAKERY_SUGGESTIONS.map((item, idx) => (
              <div key={item.id} className="py-5 first:pt-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-stone-500">
                      ۰{idx + 1}. {CATEGORY_LABELS[item.category]} · {item.bestTime}
                    </p>
                    <h4 className="mt-1 text-base font-bold text-stone-900">
                      {item.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onApplyPreset(item.presetId);
                      onClose();
                    }}
                    className="flex h-9 shrink-0 items-center gap-1 rounded-lg bg-stone-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-stone-800 whitespace-nowrap"
                  >
                    اجرای این نمونه
                    <ArrowUpLeft className="h-3.5 w-3.5" />
                  </button>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs leading-6 text-stone-600">
                  <div>
                    <dt className="inline font-semibold text-stone-900">اسلاید ۱ (معرفی): </dt>
                    <dd className="inline">{item.slide1Tip}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-stone-900">اسلاید ۲ (قیمت و مشخصات): </dt>
                    <dd className="inline">{item.slide2Tip}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-stone-900">اسلاید ۳ (لینک خرید): </dt>
                    <dd className="inline">{item.slide3Tip}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};
