import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'car'
  | 'truck'
  | 'bike'
  | 'zap'
  | 'shield'
  | 'baby'
  | 'gauge'
  | 'award';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-coupe',
    title: 'ماشین کوپه',
    icon: 'car',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کوپه اسپرت GT-Line با استارت نرم',
        caption: 'چراغ‌های LED، درب بازشو با قفل ایمنی و ریموت کنترل ۲.۴ گیگاهرتز والدین.',
        accentLabel: 'ماشین شارژی',
        targetProductId: 'ezmir-coupe-gt',
        gradientClass: 'from-[#4f3894] via-[#734db5] to-[#b54f9e]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب بین ۲ موتوره و ۴ موتوره EVA',
        caption: 'در صفحه محصول می‌توانید رنگ و پکیج موتور متناسب با نیاز کودک را انتخاب کنید.',
        accentLabel: 'تنوع مدل',
        targetProductId: 'ezmir-coupe-gt',
        gradientClass: 'from-[#5e3fa2] via-[#8b4ba8] to-[#c453a1]',
      },
    ],
  },
  {
    id: 'story-suv',
    title: 'شاسی‌بلند ۴×۴',
    icon: 'truck',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'آفرود Explorer دو‌نفره با کمک‌فنر',
        caption: 'ظرفیت تحمل وزن بالا، باتری ۱۲ ولت ۱۰ آمپر ساعت و تایرهای عریض مناسب پارک.',
        accentLabel: 'قدرت ۴×۴',
        targetProductId: 'ezmir-suv-4x4',
        gradientClass: 'from-[#3246a8] via-[#4d5ec2] to-[#7454b8]',
      },
    ],
  },
  {
    id: 'story-moto',
    title: 'موتور شارژی',
    icon: 'gauge',
    slides: [
      {
        id: 'st-3-1',
        headline: 'موتور ریس ۲۴ با چرخ کمکی جداشونده',
        caption: 'طراحی اسپرت و ایمن برای ۳ تا ۷ سال با چراغ جلو روشن و دنده عقب.',
        accentLabel: 'موتور کودک',
        targetProductId: 'ezmir-moto-r24',
        gradientClass: 'from-[#2f45a8] via-[#4c63c9] to-[#6a4fb5]',
      },
    ],
  },
  {
    id: 'story-scooter',
    title: 'اسکوتر برقی',
    icon: 'zap',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'اسکوتر تاشو Volt Glide لیتیومی',
        caption: 'فرمان قابل تنظیم، ترمز دوگانه و ۳ حالت سرعت برای سنین ۶ تا ۱۳ سال.',
        accentLabel: 'اسکوتر شارژی',
        targetProductId: 'ezmir-scooter-volt',
        gradientClass: 'from-[#553899] via-[#744fc4] to-[#a958b3]',
      },
    ],
  },
  {
    id: 'story-trike',
    title: 'سه‌چرخه',
    icon: 'baby',
    slides: [
      {
        id: 'st-5-1',
        headline: 'سه‌چرخه سایبان‌دار با دسته والدین',
        caption: 'مناسب ۱ تا ۴ سالگی با گارد محافظ دور کمر، سایبان و سبد کاربردی عقب.',
        accentLabel: 'ویژه سیسمونی',
        targetProductId: 'ezmir-trike-canopy',
        gradientClass: 'from-[#6b44a8] via-[#9152ad] to-[#c95aa6]',
      },
    ],
  },
  {
    id: 'story-bike',
    title: 'دوچرخه ۱۶',
    icon: 'bike',
    slides: [
      {
        id: 'st-6-1',
        headline: 'دوچرخه کلاسیک با قاب کامل زنجیر',
        caption: 'ایمن، سبک و همراه چرخ کمکی و سبد حصیری برای آموزش دوچرخه‌سواری.',
        accentLabel: 'دوچرخه کودک',
        targetProductId: 'ezmir-bike-16',
        gradientClass: 'from-[#433994] via-[#664ab5] to-[#985ec4]',
      },
    ],
  },
  {
    id: 'story-safety',
    title: 'ایمنی و باتری',
    icon: 'shield',
    slides: [
      {
        id: 'st-7-1',
        headline: 'استارت نرم و نگهداری صحیح باتری',
        caption: 'راهنمای شارژ اولیه و انتخاب توان موتور متناسب با سن کودک در مجله ازمیر.',
        accentLabel: 'راهنمای خرید',
        targetProductId: 'ezmir-classic-retro',
        gradientClass: 'from-[#394ea8] via-[#5d4db5] to-[#8f52b0]',
      },
    ],
  },
  {
    id: 'story-atv',
    title: 'چهارچرخ ATV',
    icon: 'award',
    slides: [
      {
        id: 'st-8-1',
        headline: 'موتور چهارچرخ پایدار برای حیاط و پارک',
        caption: 'مرکز ثقل پایین و لاستیک‌های پهن برای تجربه‌ای پرهیجان و متعادل.',
        accentLabel: 'پرفروش نمونه',
        targetProductId: 'ezmir-atv-quad',
        gradientClass: 'from-[#533899] via-[#7c4ab8] to-[#b54f9e]',
      },
    ],
  },
];
