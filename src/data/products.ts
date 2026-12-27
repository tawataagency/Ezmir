import type { CategoryId } from './categories';

import rideonCoupeImg from '../assets/images/product_rideon_coupe_1798353774304.jpg';
import rideonSuvImg from '../assets/images/product_rideon_suv_1798353774710.jpg';
import electricMotoImg from '../assets/images/product_electric_moto_1798353774845.jpg';
import electricScooterImg from '../assets/images/product_electric_scooter_1798353775545.jpg';
import kidsBicycleImg from '../assets/images/product_kids_bicycle_1798353775560.jpg';
import kidsAtvSvg from '../assets/images/product_kids_atv.svg';
import kidsTricycleSvg from '../assets/images/product_kids_tricycle.svg';
import kidsBalanceBikeSvg from '../assets/images/product_kids_balance_bike.svg';
import kidsHoverboardSvg from '../assets/images/product_kids_hoverboard.svg';
import kidsClassicCarSvg from '../assets/images/product_kids_classic_car.svg';

export type AgeBandId = 'all' | '1-3' | '3-6' | '6+';
export type MotorTierId = 'all' | '4-motor' | '2-motor' | 'electric-scooter' | 'manual';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  ageGroup: string;
  ageBand: Exclude<AgeBandId, 'all'>;
  motorPower: string;
  motorTier: Exclude<MotorTierId, 'all'>;
  batterySpec: string;
  maxWeight: string;
  controlType: string;
  safetyFeatures: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ezmir-coupe-gt',
    title: 'ماشین شارژی کودک ازمیر مدل کوپه اسپرت GT-Line',
    englishModel: 'Ezmir GT Coupe 12V',
    brandName: 'Rastar-Style',
    categoryId: 'rideon_cars',
    categoryLabel: 'ماشین شارژی کودک',
    ageGroup: '۲ تا ۶ سال',
    ageBand: '3-6',
    motorPower: '۲ موتور ۳۵ وات',
    motorTier: '2-motor',
    batterySpec: '۱۲ ولت ۷ آمپر ساعت',
    maxWeight: 'تا ۳۵ کیلوگرم',
    controlType: 'پدال داخلی + ریموت کنترل والدین',
    safetyFeatures: 'شروع حرکت نرم · کمربند ایمنی · قفل درب جانبی',
    image: rideonCoupeImg,
    gallery: [rideonCoupeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کوپه اسپرت دو‌درب با چراغ‌های LED جلو، صندلی چرمی، پخش موزیک USB و ریموت کنترل بی‌سیم والدین (مشخصات نمونه).',
    fullDescription:
      'این مدل نمایشی با بدنه براق متالیک، فرمان ارگونومیک و استارت نرم (Soft Start) برای معرفی مشخصات کلیدی یک ماشین شارژی شهری در فروشگاه ازمیر طراحی شده است. کنترل کامل جهت و سرعت توسط والدین در سنین پایین‌تر ایمنی حرکت را تضمین می‌کند.',
    variants: [
      {
        id: 'gt-orchid-2m',
        label: 'ارکیده متالیک · ۲ موتوره ۱۲ ولت',
        colorName: 'ارکیده متالیک',
        colorHex: '#9d4d82',
        optionGroupLabel: 'پکیج موتور و چرخ',
        optionValue: '۲ موتور · چرخ فشرده',
        price: 16800000,
        originalPrice: 18500000,
        stock: 6,
        image: rideonCoupeImg,
      },
      {
        id: 'gt-violet-4m',
        label: 'بنفش رویال · ۴ موتوره لاستیک EVA',
        colorName: 'بنفش رویال',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'پکیج موتور و چرخ',
        optionValue: '۴ موتور · لاستیک نرم EVA',
        price: 19400000,
        originalPrice: 21200000,
        stock: 4,
        image: rideonCoupeImg,
      },
      {
        id: 'gt-obsidian-4m',
        label: 'مشکی پیانویی · ۴ موتوره فول‌آپشن',
        colorName: 'مشکی پیانویی',
        colorHex: '#1d1831',
        optionGroupLabel: 'پکیج موتور و چرخ',
        optionValue: '۴ موتور · لاستیک نرم EVA',
        price: 19900000,
        stock: 0,
        image: rideonCoupeImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۲ تا ۶ سال' },
      { label: 'باتری', value: '۱۲ ولت ۷ آمپر ساعت (قابل شارژ)' },
      { label: 'قدرت موتور', value: '۲ تا ۴ موتور ۳۵ وات بسته به تیپ انتخابی' },
      { label: 'حداکثر تحمل وزن', value: '۳۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'پدال گاز + ریموت ۲.۴ گیگاهرتز والدین (سه سرعته)' },
      { label: 'ویژگی‌های ایمنی', value: 'کمربند ایمنی · استارت نرم · درب بازشو با قفل' },
      { label: 'وضعیت داده', value: 'مشخصات و قیمت نمایشی' },
    ],
    faqs: [
      {
        question: 'آیا والدین می‌توانند با ریموت کنترل مسیر حرکت را تغییر دهند؟',
        answer: 'در این تیپ نمونه، ریموت کنترل بی‌سیم اولویت فرمان را از پدال می‌گیرد و امکان توقف فوری دارد.',
      },
      {
        question: 'تفاوت لاستیک فشرده و EVA چیست؟',
        answer: 'لاستیک نرم EVA صدای بسیار کمتری روی سرامیک و آسفالت تولید می‌کند و ضربه‌گیری بهتر دارد.',
      },
    ],
  },
  {
    id: 'ezmir-suv-4x4',
    title: 'ماشین شارژی شاسی‌بلند کودک مدل Explorer 4×4 دونفره',
    englishModel: 'Ezmir Explorer 4x4 SUV',
    brandName: 'KiddyDrive',
    categoryId: 'rideon_cars',
    categoryLabel: 'ماشین شارژی کودک',
    ageGroup: '۳ تا ۸ سال',
    ageBand: '3-6',
    motorPower: '۴ موتور ۴۵ وات',
    motorTier: '4-motor',
    batterySpec: '۱۲ ولت ۱۰ آمپر ساعت',
    maxWeight: 'تا ۵۵ کیلوگرم',
    controlType: 'پدال + ریموت والدین با دکمه توقف',
    safetyFeatures: 'کمربند دوتایی · کمک‌فنر چهارچرخ · گارد محافظ',
    image: rideonSuvImg,
    gallery: [rideonSuvImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'چهارموتوره',
    bestSellerRank: 2,
    shortDescription:
      'آفرود بزرگ دو‌نفره با لاستیک‌های آج‌دار، کمک‌فنر مستقل، نوار نور LED سقفی و فضای جادار کابین (مشخصات نمونه).',
    fullDescription:
      'شاسی‌بلند چهارموتوره Explorer 4×4 انتخابی مناسب برای خانواده‌هایی است که فضای بزرگ‌تر، قدرت حرکت در مسیرهای پارک و دو صندلی مجزا با کمربند ایمنی می‌خواهند. تمام مشخصات فنی و قیمت این صفحه جهت نمایش قالب درج شده است.',
    variants: [
      {
        id: 'suv-matte-black',
        label: 'مشکی مات / تریم بنفش · ۱۲V 10Ah',
        colorName: 'مشکی مات و بنفش',
        colorHex: '#2d2645',
        optionGroupLabel: 'ظرفیت باتری',
        optionValue: '۱۲ ولت ۱۰ آمپر (۴ موتور)',
        price: 26500000,
        originalPrice: 29000000,
        stock: 5,
        image: rideonSuvImg,
      },
      {
        id: 'suv-indigo-24v',
        label: 'سرمه‌ای ذغالی · ارتقا ۲۴ ولت',
        colorName: 'سرمه‌ای ذغالی',
        colorHex: '#2f3a8f',
        optionGroupLabel: 'ظرفیت باتری',
        optionValue: '۲۴ ولت ۷ آمپر (۴ موتور پرقدرت)',
        price: 31200000,
        stock: 3,
        image: rideonSuvImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۳ تا ۸ سال (دونفره سبک)' },
      { label: 'باتری', value: '۱۲ ولت ۱۰ آمپر ساعت یا ۲۴ ولت ۷ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۴ موتور مستقل ۴۵ وات' },
      { label: 'حداکثر تحمل وزن', value: '۵۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'سوئیچ استارت · پدال گاز · ریموت والدین' },
      { label: 'ویژگی‌های ایمنی', value: '۲ کمربند ایمنی · کمک‌فنر چهارچرخ · دستگیره حمل' },
      { label: 'وضعیت داده', value: 'مشخصات و قیمت نمایشی' },
    ],
    faqs: [
      {
        question: 'مدت‌زمان شارژدهی باتری در استفاده معمولی چقدر است؟',
        answer: 'بسته به وزن کودک، شیب مسیر و روشن‌بودن چراغ‌ها معمولاً بین ۶۰ تا ۹۰ دقیقه شارژدهی نمایشی دارد.',
      },
    ],
  },
  {
    id: 'ezmir-moto-r24',
    title: 'موتور شارژی کودک مدل Sport Racing 24 با چرخ کمکی',
    englishModel: 'Ezmir Racing 24 Moto',
    brandName: 'SpeedKid',
    categoryId: 'rideon_motos',
    categoryLabel: 'موتور شارژی کودک',
    ageGroup: '۳ تا ۷ سال',
    ageBand: '3-6',
    motorPower: '۲ موتور ۳۵ وات',
    motorTier: '2-motor',
    batterySpec: '۱۲ ولت ۷ آمپر ساعت',
    maxWeight: 'تا ۳۵ کیلوگرم',
    controlType: 'گاز پدالی / فرمان + دکمه دنده‌عقب',
    safetyFeatures: 'چرخ کمکی جداشونده · استارت نرم · چراغ جلو LED',
    image: electricMotoImg,
    gallery: [electricMotoImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'موتور ریس اسپرت با بدنه براق، چرخ کمکی تعادل جداشونده، صدای استارت و نشانگر دیجیتال شارژ (مشخصات نمونه).',
    fullDescription:
      'موتور شارژی Racing 24 با طراحی الهام‌گرفته از موتورهای پیست و چرخ‌های کمکی مقاوم برای حفظ تعادل کودکان طراحی شده است. با افزایش مهارت کودک می‌توان چرخ‌های کمکی را به‌راحتی جدا کرد.',
    variants: [
      {
        id: 'moto-blue-12v',
        label: 'آبی رویال / سفید · ۱۲ ولت',
        colorName: 'آبی رویال',
        colorHex: '#1d4ed8',
        optionGroupLabel: 'تیپ موتور',
        optionValue: '۱۲ ولت ۲ موتوره',
        price: 11800000,
        originalPrice: 13200000,
        stock: 7,
        image: electricMotoImg,
      },
      {
        id: 'moto-plum-12v',
        label: 'بنفش متالیک / گرافیتی · ۱۲ ولت',
        colorName: 'بنفش متالیک',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'تیپ موتور',
        optionValue: '۱۲ ولت ۲ موتوره',
        price: 12100000,
        stock: 4,
        image: electricMotoImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۳ تا ۷ سال' },
      { label: 'باتری', value: '۱۲ ولت ۷ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۲ موتور ۳۵ وات' },
      { label: 'حداکثر تحمل وزن', value: '۳۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'دسته گاز و پدال پا + کلید حرکت جلو و عقب' },
      { label: 'ویژگی‌های ایمنی', value: 'چرخ کمکی تعادل جداشونده · زین ضدلغزش' },
      { label: 'وضعیت داده', value: 'مشخصات و قیمت نمایشی' },
    ],
    faqs: [
      {
        question: 'آیا چرخ‌های کمکی قابل جدا شدن هستند؟',
        answer: 'بله، پس از یادگیری حفظ تعادل توسط کودک به‌آسانی باز می‌شوند.',
      },
    ],
  },
  {
    id: 'ezmir-scooter-volt',
    title: 'اسکوتر شارژی تاشو کودک و نوجوان مدل Volt Glide',
    englishModel: 'Ezmir Volt Glide E-Scooter',
    brandName: 'UrbanKid',
    categoryId: 'scooters',
    categoryLabel: 'اسکوتر شارژی',
    ageGroup: '۶ تا ۱۳ سال',
    ageBand: '6+',
    motorPower: 'موتور هاب ۱۵۰ وات',
    motorTier: 'electric-scooter',
    batterySpec: 'لیتیوم ۲۴ ولت ۴.۵ آمپر',
    maxWeight: 'تا ۶۵ کیلوگرم',
    controlType: 'دریچه گاز شستی + ۳ حالت سرعت',
    safetyFeatures: 'ترمز عقب پدالی و الکترونیکی · نوار LED · قفل تاشو',
    image: electricScooterImg,
    gallery: [electricScooterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'بدنه آلومینیومی سبک با مکانیزم تاشو سریع، نوار نورپردازی ایمنی روی کفی و فرمان قابل تنظیم ارتفاع (مشخصات نمونه).',
    fullDescription:
      'اسکوتر شارژی Volt Glide برای تردد تفریحی در پارک و محوطه‌های ایمن طراحی شده است. وزن سبک، تنظیم ارتفاع فرمان متناسب با رشد کودک و محدودکننده سرعت در سه حالت مختلف، ایمنی و دوام مناسبی ارائه می‌دهد.',
    variants: [
      {
        id: 'scooter-violet',
        label: 'بنفش آنودایز · ۲۵ کیلومتر برد نمایشی',
        colorName: 'بنفش آنودایز',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'توان و باتری',
        optionValue: '۱۵۰ وات · باتری لیتیوم ۲۴V',
        price: 13900000,
        originalPrice: 15400000,
        stock: 9,
        image: electricScooterImg,
      },
      {
        id: 'scooter-slate',
        label: 'خاکستری تیره · باتری تقویت‌شده',
        colorName: 'خاکستری تیره',
        colorHex: '#334155',
        optionGroupLabel: 'توان و باتری',
        optionValue: '۲۰۰ وات · باتری لیتیوم ۲۴V',
        price: 15800000,
        stock: 5,
        image: electricScooterImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۶ تا ۱۳ سال' },
      { label: 'باتری', value: 'لیتیومی ۲۴ ولت ۴.۵ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۱۵۰ وات براشلس (محدودیت سرعت ایمن)' },
      { label: 'حداکثر تحمل وزن', value: '۶۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'اهرم شستی گاز · ۳ دنده سرعت · نمایشگر شارژ' },
      { label: 'ویژگی‌های ایمنی', value: 'ترمز دوگانه · کفی ضدلغزش · چراغ LED جلو و جانبی' },
      { label: 'وضعیت داده', value: 'مشخصات و قیمت نمایشی' },
    ],
    faqs: [
      {
        question: 'آیا برای نگهداری در صندوق خودرو تا می‌شود؟',
        answer: 'بله، ضامن تاشو در پایین فرمان امکان جمع‌شدن سریع اسکوتر را می‌دهد.',
      },
    ],
  },
  {
    id: 'ezmir-bike-16',
    title: 'دوچرخه کودک سایز ۱۶ مدل Classic Violet همراه سبد',
    englishModel: 'Ezmir Classic Bike 16"',
    brandName: 'JuniorCycle',
    categoryId: 'bicycles',
    categoryLabel: 'دوچرخه کودک',
    ageGroup: '۴ تا ۷ سال',
    ageBand: '3-6',
    motorPower: 'رکابی (بدون موتور)',
    motorTier: 'manual',
    batterySpec: 'نیاز به باتری ندارد',
    maxWeight: 'تا ۴۵ کیلوگرم',
    controlType: 'فرمان کلاسیک + ترمز جلو و عقب',
    safetyFeatures: 'محافظ کامل زنجیر · چرخ کمکی · گلگیر فلزی',
    image: kidsBicycleImg,
    gallery: [kidsBicycleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'دوچرخه سایز ۱۶ با فریم استیل رنگ کوره‌ای بنفش، سبد حصیری جلو، زین ارگونومیک و قاب کامل زنجیر (مشخصات نمونه).',
    fullDescription:
      'دوچرخه کودک Classic Violet ترکیبی از ظاهر کلاسیک و ایمنی روزمره است. قاب محافظ کامل زنجیر مانع برخورد لباس کودک با دنده می‌شود و ارتفاع زین و فرمان به‌راحتی قابل تنظیم است.',
    variants: [
      {
        id: 'bike16-violet',
        label: 'بنفش کلاسیک · سایز ۱۶',
        colorName: 'بنفش کلاسیک',
        colorHex: '#4b2e83',
        optionGroupLabel: 'سایز چرخ',
        optionValue: 'سایز ۱۶ (۴ تا ۷ سال)',
        price: 8400000,
        originalPrice: 9300000,
        stock: 8,
        image: kidsBicycleImg,
      },
      {
        id: 'bike12-plum',
        label: 'ارغوانی · سایز ۱۲',
        colorName: 'ارغوانی',
        colorHex: '#9d4d82',
        optionGroupLabel: 'سایز چرخ',
        optionValue: 'سایز ۱۲ (۳ تا ۵ سال)',
        price: 7200000,
        stock: 6,
        image: kidsBicycleImg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۴ تا ۷ سال (قد ۱۰۰ تا ۱۲۰ سانتی‌متر)' },
      { label: 'نوع پیشرانه', value: 'رکابی تک‌سرعته' },
      { label: 'حداکثر تحمل وزن', value: '۴۵ کیلوگرم' },
      { label: 'سیستم ترمز', value: 'ترمز جلو لقمه‌ای + عقب کاسه‌ای/کمرکش' },
      { label: 'ویژگی‌های ایمنی', value: 'قاب محافظ زنجیر · چرخ کمکی · زنگ فلزی' },
      { label: 'اقلام همراه', value: 'سبد حصیری جلو و گلگیر هماهنگ' },
    ],
    faqs: [
      {
        question: 'سایز ۱۲ و ۱۶ برای چه سنی مناسب است؟',
        answer: 'معمولاً سایز ۱۲ برای ۳ تا ۵ سال و سایز ۱۶ برای ۴ تا ۷ سال پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'ezmir-atv-quad',
    title: 'موتور چهارچرخ شارژی کودک مدل Quad ATV 4×4',
    englishModel: 'Ezmir Quad ATV 4x4',
    brandName: 'KiddyDrive',
    categoryId: 'rideon_motos',
    categoryLabel: 'موتور شارژی کودک',
    ageGroup: '۳ تا ۸ سال',
    ageBand: '3-6',
    motorPower: '۴ موتور ۳۵ وات',
    motorTier: '4-motor',
    batterySpec: '۱۲ ولت ۱۰ آمپر ساعت',
    maxWeight: 'تا ۴۵ کیلوگرم',
    controlType: 'دسته فرمان پهن + دنده جلو و عقب',
    safetyFeatures: 'پایداری چهارچرخ · زیرپایی ضدلغزش · گارد جلو',
    image: kidsAtvSvg,
    gallery: [kidsAtvSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'چهارچرخ پایدار با تایرهای عریض، فرمان کنترل آسان و گارد محافظ سپر جلو مناسب پارک و حیاط (تصویر گرافیکی نمونه).',
    fullDescription:
      'موتور چهارچرخ شارژی Quad ATV به دلیل عرض محور مناسب و مرکز ثقل پایین، تعادل بسیار بالایی در حرکت دارد و برای کودکانی که هنوز به سراغ موتور دوچرخ نمی‌روند گزینه جذابی است.',
    variants: [
      {
        id: 'atv-violet-4m',
        label: 'بنفش / سرمه‌ای · ۴ موتوره',
        colorName: 'بنفش و سرمه‌ای',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'پکیج قدرت',
        optionValue: '۴ موتور ۱۲ ولت',
        price: 15200000,
        originalPrice: 16900000,
        stock: 5,
        image: kidsAtvSvg,
      },
      {
        id: 'atv-dark-2m',
        label: 'مشکی ذغالی · ۲ موتوره',
        colorName: 'مشکی ذغالی',
        colorHex: '#1d1831',
        optionGroupLabel: 'پکیج قدرت',
        optionValue: '۲ موتور ۱۲ ولت',
        price: 12900000,
        stock: 4,
        image: kidsAtvSvg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۳ تا ۸ سال' },
      { label: 'باتری', value: '۱۲ ولت ۱۰ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۲ یا ۴ موتور ۳۵ وات' },
      { label: 'حداکثر تحمل وزن', value: '۴۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'پدال پایی · کلید تغییر سرعت کند و تند' },
      { label: 'ویژگی‌های ایمنی', value: 'چهارچرخ عریض ضدواژگونی · سپر جلو مقاوم' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-trike-canopy',
    title: 'سه‌چرخه کودک سایبان‌دار با دسته هدایت والدین',
    englishModel: 'Ezmir Comfort Trike',
    brandName: 'BabyJoy-Style',
    categoryId: 'tricycles',
    categoryLabel: 'سه‌چرخه کودک',
    ageGroup: '۱ تا ۴ سال',
    ageBand: '1-3',
    motorPower: 'رکابی / هدایت والدین',
    motorTier: 'manual',
    batterySpec: 'نیاز به باتری ندارد',
    maxWeight: 'تا ۲۵ کیلوگرم',
    controlType: 'دسته کنترل والدین + پدال آزادشونده',
    safetyFeatures: 'سایبان UV · گارد محافظ دور صندلی · ترمز چرخ عقب',
    image: kidsTricycleSvg,
    gallery: [kidsTricycleSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'سه‌چرخه چندحالته با سایبان قابل تنظیم، سبد وسایل عقب و دسته فرمان والدین قابل جداسازی (تصویر گرافیکی نمونه).',
    fullDescription:
      'این سه‌چرخه همراه با رشد کودک از حالت کالسکه‌ای تحت کنترل والدین به سه‌چرخه مستقل رکابی تبدیل می‌شود و در پیاده‌روی‌های روزانه آسایش و ایمنی کودک را فراهم می‌کند.',
    variants: [
      {
        id: 'trike-purple-std',
        label: 'بنفش / یاسی · تک‌تیپ کامل',
        colorName: 'بنفش و یاسی',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'تجهیزات',
        optionValue: 'سایبان + دسته والدین + سبد',
        price: 5400000,
        originalPrice: 6100000,
        stock: 11,
        image: kidsTricycleSvg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۱ تا ۴ سال' },
      { label: 'حداکثر تحمل وزن', value: '۲۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'دسته هدایت تلسکوپی والدین' },
      { label: 'ویژگی‌های ایمنی', value: 'گارد محافظ کمری · سایبان · ترمز پارک چرخ عقب' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-classic-retro',
    title: 'ماشین شارژی کلاسیک کودک مدل Retro Cruiser',
    englishModel: 'Ezmir Retro Cruiser 12V',
    brandName: 'Rastar-Style',
    categoryId: 'rideon_cars',
    categoryLabel: 'ماشین شارژی کودک',
    ageGroup: '۱.۵ تا ۴.۵ سال',
    ageBand: '1-3',
    motorPower: '۲ موتور ۲۵ وات',
    motorTier: '2-motor',
    batterySpec: '۱۲ ولت ۴.۵ آمپر ساعت',
    maxWeight: 'تا ۲۸ کیلوگرم',
    controlType: 'پدال داخلی + ریموت کنترل والدین',
    safetyFeatures: 'سرعت محدود کودک‌دوستانه · استارت نرم · کمربند',
    image: kidsClassicCarSvg,
    gallery: [kidsClassicCarSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'طراحی کلاسیک و نوستالژیک مناسب سنین پایین‌تر و هدیه سیسمونی با ریموت والدین و صندلی راحت (تصویر گرافیکی نمونه).',
    fullDescription:
      'Retro Cruiser با ظاهر خاطره‌انگیز و ابعاد متناسب با محیط خانه و آپارتمان، یکی از محبوب‌ترین گزینه‌ها برای خرید سیسمونی و سال‌های نخست کودکی است.',
    variants: [
      {
        id: 'retro-indigo-std',
        label: 'آبی کلاسیک / کرم · ۱۲ ولت',
        colorName: 'آبی کلاسیک',
        colorHex: '#2f3a8f',
        optionGroupLabel: 'موتور و کنترل',
        optionValue: '۲ موتور + ریموت ۲.۴G',
        price: 12400000,
        stock: 6,
        image: kidsClassicCarSvg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۱.۵ تا ۴.۵ سال' },
      { label: 'باتری', value: '۱۲ ولت ۴.۵ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۲ موتور ۲۵ وات آرام‌حرکت' },
      { label: 'حداکثر تحمل وزن', value: '۲۸ کیلوگرم' },
      { label: 'ویژگی‌های ایمنی', value: 'شروع نرم · کمربند ایمنی · سرعت کنترل‌شده' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-hoverboard-x',
    title: 'اسکوتر برقی هاوربرد هوشمند ۶.۵ اینچ نورانی',
    englishModel: 'Ezmir Smart Hoverboard 6.5"',
    brandName: 'UrbanKid',
    categoryId: 'scooters',
    categoryLabel: 'اسکوتر شارژی',
    ageGroup: '۷ تا ۱۴ سال',
    ageBand: '6+',
    motorPower: '۲ موتور هاب ۲۵۰ وات',
    motorTier: 'electric-scooter',
    batterySpec: 'لیتیوم ۳۶ ولت ۴ آمپر',
    maxWeight: 'تا ۷۵ کیلوگرم',
    controlType: 'ژیروسکوپ خودتراز هوشمند',
    safetyFeatures: 'پد ضدلغزش · چراغ LED جلو · هشدار شارژ پایین',
    image: kidsHoverboardSvg,
    gallery: [kidsHoverboardSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'هاوربرد تعادلی خودتراز با چراغ‌های LED رنگی، سنسور هوشمند وزن و تایرهای توپر ۶.۵ اینچی (تصویر گرافیکی نمونه).',
    fullDescription:
      'هاوربرد ۶.۵ اینچی با فناوری تراز خودکار (Auto Balance) یادگیری حرکت را برای کودکان و نوجوانان بسیار ساده می‌کند. استفاده از کلاه و لوازم ایمنی هنگام سواری توصیه می‌شود.',
    variants: [
      {
        id: 'hover-violet-std',
        label: 'بنفش کهکشانی · ۶.۵ اینچ',
        colorName: 'بنفش کهکشانی',
        colorHex: '#5e3fa2',
        optionGroupLabel: 'سایز چرخ',
        optionValue: '۶.۵ اینچ خودتراز',
        price: 10900000,
        originalPrice: 12100000,
        stock: 7,
        image: kidsHoverboardSvg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۷ تا ۱۴ سال' },
      { label: 'باتری', value: 'لیتیوم ۳۶ ولت ۴ آمپر ساعت' },
      { label: 'قدرت موتور', value: '۲ موتور هاب ۲۵۰ وات' },
      { label: 'حداکثر تحمل وزن', value: '۷۵ کیلوگرم' },
      { label: 'ویژگی‌های ایمنی', value: 'خودتراز · سنسور پا · هشدار باتری کم' },
    ],
    faqs: [],
  },
  {
    id: 'ezmir-balance-bike',
    title: 'دوچرخه تعادلی کودک بدون پدال مدل Mini Rider',
    englishModel: 'Ezmir Balance Bike 12"',
    brandName: 'JuniorCycle',
    categoryId: 'bicycles',
    categoryLabel: 'دوچرخه کودک',
    ageGroup: '۲ تا ۴.۵ سال',
    ageBand: '1-3',
    motorPower: 'بدون موتور (تعادلی)',
    motorTier: 'manual',
    batterySpec: 'نیاز به باتری ندارد',
    maxWeight: 'تا ۲۵ کیلوگرم',
    controlType: 'تعادل مستقیم با پای کودک',
    safetyFeatures: 'دستگیره ضدلغزش · محدودکننده زاویه فرمان · تایر فومی',
    image: kidsBalanceBikeSvg,
    gallery: [kidsBalanceBikeSvg],
    hasVariants: false,
    shortDescription:
      'سبک‌ترین راه آموزش حفظ تعادل پیش از دوچرخه رکابی؛ وزن پایین، زین نرم قابل تنظیم و چرخ بدون نیاز به باد (تصویر گرافیکی نمونه).',
    fullDescription:
      'دوچرخه تعادلی به کودکان کمک می‌کند پیش از درگیری با پدال‌زدن، حس تعادل و هدایت فرمان را در یک محیط ایمن و شاد بیاموزند.',
    variants: [
      {
        id: 'bal-indigo-std',
        label: 'سرمه‌ای / ارغوانی · ۱۲ اینچ',
        colorName: 'سرمه‌ای ارغوانی',
        colorHex: '#2f3a8f',
        optionGroupLabel: 'جنس تایر',
        optionValue: 'تایر EVA ضدپنچری',
        price: 3950000,
        stock: 14,
        image: kidsBalanceBikeSvg,
      },
    ],
    specs: [
      { label: 'رده سنی پیشنهادی', value: '۲ تا ۴.۵ سال' },
      { label: 'حداکثر تحمل وزن', value: '۲۵ کیلوگرم' },
      { label: 'امکانات کنترلی', value: 'فرمان سبک با محدودیت چرخش ایمن' },
      { label: 'ویژگی‌های ایمنی', value: 'بدون زنجیر و پدال تیز · تایر ضدپنچری' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
