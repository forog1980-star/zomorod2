import {
  BakerySuggestion,
  CategoryPreset,
  CustomCategory,
  ProductCategory,
  ProductSpec,
  SlideImageTransform,
  SlideTransformMap,
  StoryProduct,
} from '../types/story';
import breadSourdoughImg from '../assets/images/bread_sourdough_artisan_1797245896991.jpg';
import cakePistachioImg from '../assets/images/cake_pistachio_raspberry_1797245899057.jpg';
import drinkHotLatteImg from '../assets/images/drink_hot_latte_art_1797245898529.jpg';
import drinkIcedMatchaImg from '../assets/images/drink_iced_matcha_latte_1797245898630.jpg';

const LEGACY_PRESET_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/bread_sourdough_artisan_1797245896991.jpg': breadSourdoughImg,
  '/src/assets/images/cake_pistachio_raspberry_1797245899057.jpg': cakePistachioImg,
  '/src/assets/images/drink_hot_latte_art_1797245898529.jpg': drinkHotLatteImg,
  '/src/assets/images/drink_iced_matcha_latte_1797245898630.jpg': drinkIcedMatchaImg,
};

export function resolvePresetImageUrl(url?: string): string {
  if (!url) return breadSourdoughImg;
  return LEGACY_PRESET_IMAGE_MAP[url] ?? url;
}

export function getSlideImageUrl(
  product: Pick<StoryProduct, 'imageUrl' | 'slideImages'>,
  slideNumber: 1 | 2 | 3
): string {
  const custom = product.slideImages?.[slideNumber];
  return custom && custom.trim() ? custom : product.imageUrl;
}

export const DEFAULT_SLIDE_TRANSFORM: SlideImageTransform = {
  zoom: 1,
  offsetX: 0,
  offsetY: 0,
  brightness: 100,
  contrast: 100,
  radius: 14,
  saturation: 100,
  warmth: 0,
  vignette: 0,
  lightIntensity: 0,
  lightAngle: 'top-right',
  lightColor: '#FFF4DC',
  shadowBlur: 0,
  shadowOpacity: 32,
  shadowColor: '#1A120B',
  shadowOffsetY: 12,
  photoShape: 'auto',
  photoBorder: 'thin',
};

export function resolveSlideTransform(
  t?: Partial<SlideImageTransform>
): SlideImageTransform {
  return {
    ...DEFAULT_SLIDE_TRANSFORM,
    ...(t ?? {}),
  };
}

export function createDefaultSlideTransforms(): SlideTransformMap {
  return {
    1: { ...DEFAULT_SLIDE_TRANSFORM },
    2: { ...DEFAULT_SLIDE_TRANSFORM },
    3: { ...DEFAULT_SLIDE_TRANSFORM },
  };
}

export interface PhotoLightingPreset {
  id: string;
  label: string;
  patch: Partial<SlideImageTransform>;
}

export const PHOTO_LIGHTING_PRESETS: PhotoLightingPreset[] = [
  {
    id: 'natural',
    label: 'طبیعی',
    patch: {
      brightness: 100,
      contrast: 100,
      saturation: 100,
      warmth: 0,
      vignette: 0,
      lightIntensity: 0,
      shadowBlur: 0,
      shadowOpacity: 30,
      shadowOffsetY: 10,
    },
  },
  {
    id: 'golden-bakery',
    label: 'نور طلایی نانوایی',
    patch: {
      brightness: 105,
      contrast: 106,
      saturation: 116,
      warmth: 22,
      vignette: 18,
      lightIntensity: 32,
      lightAngle: 'top-right',
      lightColor: '#FFE8B6',
      shadowBlur: 18,
      shadowOpacity: 36,
      shadowColor: '#3B2314',
      shadowOffsetY: 12,
    },
  },
  {
    id: 'dramatic-cafe',
    label: 'کافه دراماتیک',
    patch: {
      brightness: 95,
      contrast: 118,
      saturation: 108,
      warmth: 10,
      vignette: 42,
      lightIntensity: 38,
      lightAngle: 'top-center',
      lightColor: '#FFF3DA',
      shadowBlur: 26,
      shadowOpacity: 52,
      shadowColor: '#120C08',
      shadowOffsetY: 16,
    },
  },
  {
    id: 'bright-editorial',
    label: 'روشن ویترینی',
    patch: {
      brightness: 110,
      contrast: 104,
      saturation: 112,
      warmth: -8,
      vignette: 8,
      lightIntensity: 28,
      lightAngle: 'top-left',
      lightColor: '#FFFFFF',
      shadowBlur: 22,
      shadowOpacity: 28,
      shadowColor: '#174C3C',
      shadowOffsetY: 14,
    },
  },
];

export const DEFAULT_CATEGORIES: CustomCategory[] = [
  { id: 'bread', label: 'نان و کروسان', isCustom: false },
  { id: 'cake', label: 'کیک و شیرینی', isCustom: false },
  { id: 'hot-drink', label: 'نوشیدنی گرم', isCustom: false },
  { id: 'cold-drink', label: 'نوشیدنی سرد', isCustom: false },
];

export const CATEGORY_LABELS: Record<string, string> = {
  bread: 'نان و کروسان',
  cake: 'کیک و شیرینی',
  'hot-drink': 'نوشیدنی گرم',
  'cold-drink': 'نوشیدنی سرد',
};

export function getCategoryLabel(
  categoryId: ProductCategory,
  allCategories: CustomCategory[]
): string {
  const found = allCategories.find((c) => c.id === categoryId);
  return found?.label || CATEGORY_LABELS[categoryId] || categoryId;
}

export const QUICK_SPECS_BY_CATEGORY: Record<
  string,
  Array<{ label: string; value: string }>
> = {
  bread: [
    { label: 'وزن خالص', value: '۵۰۰ گرم' },
    { label: 'زمان تخمیر', value: '۲۴ ساعته طبیعی' },
    { label: 'نوع آرد', value: 'گندم کامل و چاودار' },
    { label: 'ماده اصلی', value: 'کره حیوانی فرانسوی' },
  ],
  cake: [
    { label: 'وزن هر برش', value: '۱۸۰ گرم' },
    { label: 'فیلینگ', value: 'کرم پسته دست‌ساز و تمشک' },
    { label: 'میزان شیرینی', value: 'متعادل و کم‌شکر' },
    { label: 'نگهداری', value: 'در یخچال تا ۷۲ ساعت' },
  ],
  'hot-drink': [
    { label: 'حجم سرو', value: '۳۰۰ میلی‌لیتر' },
    { label: 'نوع دانه', value: '۱۰۰٪ عربیکا برشت مدیوم' },
    { label: 'نوع شیر', value: 'شیر تازه یا شیر جو دوسر' },
    { label: 'نت طعمی', value: 'کارامل و شکلات' },
  ],
  'cold-drink': [
    { label: 'حجم سرو', value: '۳۵۰ میلی‌لیتر' },
    { label: 'پایه نوشیدنی', value: 'ماچا تشریفاتی ژاپن' },
    { label: 'نوع شیر', value: 'شیر سرد پرچرب یا بادام' },
    { label: 'شیرین‌کننده', value: 'سیروپ وانیل طبیعی' },
  ],
  default: [
    { label: 'وزن / حجم', value: '۳۰۰ گرم' },
    { label: 'تولید', value: 'پخت تازه روزانه' },
    { label: 'مواد اولیه', value: 'طبیعی و دست‌ساز' },
    { label: 'بسته‌بندی', value: 'مناسب ارسال و بیرون‌بر' },
  ],
};

export function getQuickSpecsForCategory(category: ProductCategory) {
  return QUICK_SPECS_BY_CATEGORY[category] ?? QUICK_SPECS_BY_CATEGORY.default;
}

export const CATEGORY_PRESETS: CategoryPreset[] = [
  {
    id: 'preset-bread',
    category: 'bread',
    categoryTitle: 'نان و کروسان',
    shortLabel: 'ساوردو و کروسان',
    data: {
      category: 'bread',
      name: 'نان ساوردو روستایی و کروسان کره',
      subtitle: '',
      freshnessNote: '',
      imageUrl: breadSourdoughImg,
      slideTransforms: createDefaultSlideTransforms(),
      price: '165000',
      originalPrice: '190000',
      unitLabel: 'هر قرص ۵۰۰ گرمی',
      priceNote: '',
      showSpecs: false,
      specs: [
        { id: 'sp-b1', label: 'وزن خالص', value: '۵۰۰ گرم' },
        { id: 'sp-b2', label: 'زمان تخمیر', value: '۲۴ ساعت خمیرترش' },
      ],
      buyUrl: 'https://nanoghahveh.ir/order/sourdough',
      linkStickerLabel: 'سفارش آنلاین',
      ctaHeadline: 'همین حالا گرم و تازه سفارش دهید',
      ctaSubtext: 'ارسال سریع و تازه تا درب منزل',
      showQrCode: false,
      colorMood: 'contrast',
      visualStyle: 'editorial',
      autoColorMatch: true,
      selectedColorHex: '#9C6B3B',
      secondaryColorHex: '#D8B384',
    },
  },
  {
    id: 'preset-cake',
    category: 'cake',
    categoryTitle: 'کیک و شیرینی',
    shortLabel: 'کیک پسته و تمشک',
    data: {
      category: 'cake',
      name: 'کیک لایه‌ای پسته و تمشک تازه',
      subtitle: '',
      freshnessNote: '',
      imageUrl: cakePistachioImg,
      slideTransforms: createDefaultSlideTransforms(),
      price: '215000',
      originalPrice: '245000',
      unitLabel: 'هر اسلایس ۱۸۰ گرمی',
      priceNote: '',
      showSpecs: false,
      specs: [
        { id: 'sp-c1', label: 'وزن هر برش', value: '۱۸۰ گرم' },
        { id: 'sp-c2', label: 'ماده اصلی', value: 'پسته خالص رفسنجان' },
      ],
      buyUrl: 'https://nanoghahveh.ir/order/pistachio-cake',
      linkStickerLabel: 'سفارش آنلاین',
      ctaHeadline: 'یک عصرانه شیرین و به‌یادماندنی',
      ctaSubtext: 'آماده سفارش آنلاین و ارسال سریع',
      showQrCode: false,
      colorMood: 'contrast',
      visualStyle: 'editorial',
      autoColorMatch: true,
      selectedColorHex: '#7A8E62',
      secondaryColorHex: '#C4CFAD',
    },
  },
  {
    id: 'preset-hot',
    category: 'hot-drink',
    categoryTitle: 'نوشیدنی گرم',
    shortLabel: 'لاته کارامل نمکی',
    data: {
      category: 'hot-drink',
      name: 'لاته کارامل نمکی اختصاصی',
      subtitle: '',
      freshnessNote: '',
      imageUrl: drinkHotLatteImg,
      slideTransforms: createDefaultSlideTransforms(),
      price: '145000',
      originalPrice: '165000',
      unitLabel: 'فنجان ۳۰۰ میلی‌لیتر',
      priceNote: '',
      showSpecs: false,
      specs: [
        { id: 'sp-h1', label: 'دانه قهوه', value: '۱۰۰٪ عربیکا اتیوپی' },
        { id: 'sp-h2', label: 'حجم سرو', value: '۳۰۰ میلی‌لیتر' },
      ],
      buyUrl: 'https://nanoghahveh.ir/order/salted-caramel-latte',
      linkStickerLabel: 'سفارش آنلاین',
      ctaHeadline: 'عطر قهوه تازه، آماده تحویل',
      ctaSubtext: 'سفارش آسان به‌صورت حضوری و آنلاین',
      showQrCode: false,
      colorMood: 'contrast',
      visualStyle: 'editorial',
      autoColorMatch: true,
      selectedColorHex: '#6F4A30',
      secondaryColorHex: '#C79B6D',
    },
  },
  {
    id: 'preset-cold',
    category: 'cold-drink',
    categoryTitle: 'نوشیدنی سرد',
    shortLabel: 'آیس ماچا لاته',
    data: {
      category: 'cold-drink',
      name: 'آیس ماچا لاته تشریفاتی',
      subtitle: '',
      freshnessNote: '',
      imageUrl: drinkIcedMatchaImg,
      slideTransforms: createDefaultSlideTransforms(),
      price: '175000',
      originalPrice: '',
      unitLabel: 'لیوان ۳۵۰ میلی‌لیتر',
      priceNote: '',
      showSpecs: false,
      specs: [
        { id: 'sp-d1', label: 'پایه نوشیدنی', value: 'ماچا گرید تشریفاتی' },
        { id: 'sp-d2', label: 'حجم سرو', value: '۳۵۰ میلی‌لیتر' },
      ],
      buyUrl: 'https://nanoghahveh.ir/order/iced-matcha',
      linkStickerLabel: 'سفارش آنلاین',
      ctaHeadline: 'طراوت واقعی وسط روز کاری',
      ctaSubtext: 'ارسال خنک و سریع تا محل شما',
      showQrCode: false,
      colorMood: 'contrast',
      visualStyle: 'minimal',
      autoColorMatch: true,
      selectedColorHex: '#4E7A38',
      secondaryColorHex: '#B6CFA2',
    },
  },
];

export const BAKERY_SUGGESTIONS: BakerySuggestion[] = [
  {
    id: 'sug-bread',
    category: 'bread',
    title: 'نان‌های تازه و کروسان‌های صبحگاهی',
    bestTime: 'بهترین ساعت انتشار: ۸ تا ۱۰ صبح',
    slide1Tip:
      'در اسلاید اول فقط عکس بزرگ و نام محصول نمایش داده می‌شود تا بافت طلایی و تردی نان تمام توجه مخاطب را بگیرد.',
    slide2Tip:
      'پس‌زمینه سفید و متضاد اسلاید دوم باعث می‌شود قیمت و درصد تخفیف بلافاصله در چشم مخاطب بنشیند.',
    slide3Tip:
      'دکمه ساده «سفارش آنلاین» بدون شلوغی اضافی، مخاطب را مستقیم به صفحه ثبت سفارش هدایت می‌کند.',
    presetId: 'preset-bread',
  },
  {
    id: 'sug-cake',
    category: 'cake',
    title: 'کیک‌های روز و شیرینی‌های ویترینی',
    bestTime: 'بهترین ساعت انتشار: ۳ تا ۵ عصر',
    slide1Tip:
      'عکس عمودی از برش لایه‌های کیک روی زمینه همرنگ محصول، جلوه ویترینی و لوکس ایجاد می‌کند.',
    slide2Tip:
      'وزن هر اسلایس و قیمت واضح روی زمینه سفید تمیز، تصمیم‌گیری برای سفارش عصرانه را سریع می‌کند.',
    slide3Tip:
      'در صورت نیاز به سفارش حضوری یا رزرو کیک تولد، می‌توانید کد QR اختیاری اسلاید سوم را روشن کنید.',
    presetId: 'preset-cake',
  },
  {
    id: 'sug-hot',
    category: 'hot-drink',
    title: 'نوشیدنی‌های گرم و اسپرسو بار',
    bestTime: 'بهترین ساعت انتشار: ۹ صبح و ۶ عصر',
    slide1Tip:
      'زمینه تیره و گرم هماهنگ با قهوه در اسلاید اول، بخار و فوم لاته را بسیار اشتهاآورتر نشان می‌دهد.',
    slide2Tip:
      'اگر ویژگی خاصی (مثل دانه ۱۰۰٪ عربیکا یا شیر گیاهی) دارید، تیک «نمایش مشخصات اختیاری» را در مرحله دوم فعال کنید.',
    slide3Tip:
      'تیتر کوتاه دعوت به سفارش و متن ارسال عمومی (سازگار با اسنپ‌فود و سایت خودتان) نرخ کلیک را بالا می‌برد.',
    presetId: 'preset-hot',
  },
  {
    id: 'sug-cold',
    category: 'cold-drink',
    title: 'نوشیدنی‌های سرد، ماچا و آیس کافی',
    bestTime: 'بهترین ساعت انتشار: ۱۲ ظهر تا ۴ بعدازظهر',
    slide1Tip:
      'رنگ سبز زنده ماچا یا نارنجی آیس آمریکانو به‌صورت خودکار پس‌زمینه اسلاید اول و سوم را می‌سازد.',
    slide2Tip:
      'صفحه دوم سفید و خلوت، حجم لیوان و قیمت را با حداکثر خوانایی نمایش می‌دهد.',
    slide3Tip:
      'روی دکمه «سفارش آنلاین» لینک منو یا فروشگاه خود را بگذارید تا مشتری با یک لمس خرید کند.',
    presetId: 'preset-cold',
  },
];

export function createEmptySpec(): ProductSpec {
  return {
    id: `spec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label: '',
    value: '',
  };
}
