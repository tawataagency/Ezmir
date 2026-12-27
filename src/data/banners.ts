import type { CategoryId } from './categories';

import heroShowroomImg from '../assets/images/hero_ezmir_showroom_1798353774170.jpg';
import rideonCoupeImg from '../assets/images/product_rideon_coupe_1798353774304.jpg';
import rideonSuvImg from '../assets/images/product_rideon_suv_1798353774710.jpg';
import electricMotoImg from '../assets/images/product_electric_moto_1798353774845.jpg';
import electricScooterImg from '../assets/images/product_electric_scooter_1798353775545.jpg';
import kidsBicycleImg from '../assets/images/product_kids_bicycle_1798353775560.jpg';
import kidsTricycleSvg from '../assets/images/product_kids_tricycle.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-showroom',
    eyebrow: 'بازرگانی اتومبیل کودک ازمیر · اصفهان',
    title: 'دنیای شاد ماشین و موتور شارژی کودک',
    subtitle: 'مرکز فروش برترین برندهای شارژی، اسکوتر، سه‌چرخه و دوچرخه کودک با مشخصات شفاف باتری و ایمنی',
    ctaLabel: 'مشاهده ماشین‌های شارژی',
    targetProductId: 'ezmir-coupe-gt',
    image: heroShowroomImg,
    gradientBg: 'from-[#3f2c78] via-[#6243a8] to-[#8a51b5]',
  },
  {
    id: 'slide-suv',
    eyebrow: 'قدرت چهارموتوره و ریموت والدین',
    title: 'شاسی‌بلندهای ۴×۴ دونفره کودک',
    subtitle: 'باتری ۱۲ ولت پرظرفیت، کمک‌فنر چهارچرخ و کمربند ایمنی مجزا برای سواری مطمئن در پارک',
    ctaLabel: 'بررسی مدل Explorer 4×4',
    targetProductId: 'ezmir-suv-4x4',
    image: rideonSuvImg,
    gradientBg: 'from-[#314199] via-[#4d56b8] to-[#7455b8]',
  },
  {
    id: 'slide-scooter',
    eyebrow: 'تنوع حرکت برای سنین بالاتر',
    title: 'اسکوترهای شارژی تاشو و موتور ریس',
    subtitle: 'کنترل سرعت هوشمند، بدنه سبک و نورپردازی ایمنی برای تجربه‌ای پرانرژی و مطمئن',
    ctaLabel: 'مشاهده اسکوترهای شارژی',
    targetCategory: 'scooters',
    image: electricScooterImg,
    gradientBg: 'from-[#4f3491] via-[#7c4ab8] to-[#b555a3]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cars',
    tag: 'کوپه و شاسی‌بلند',
    title: 'ماشین شارژی کودک',
    subtitle: '۲ و ۴ موتوره با ریموت والدین',
    categoryId: 'rideon_cars',
    image: rideonCoupeImg,
    surfaceGradient: 'from-[#5e3fa2] via-[#834eb0] to-[#c453a1]',
  },
  {
    id: 'quad-motos',
    tag: 'ریس و چهارچرخ',
    title: 'موتور شارژی کودک',
    subtitle: 'همراه چرخ کمکی تعادل',
    categoryId: 'rideon_motos',
    image: electricMotoImg,
    surfaceGradient: 'from-[#3246a8] via-[#4662c4] to-[#6d5bc4]',
  },
  {
    id: 'quad-scooters',
    tag: 'شهری و تاشو',
    title: 'اسکوتر شارژی',
    subtitle: 'باتری لیتیومی و ترمز ایمن',
    categoryId: 'scooters',
    image: electricScooterImg,
    surfaceGradient: 'from-[#553899] via-[#734fc2] to-[#9864cf]',
  },
  {
    id: 'quad-bikes',
    tag: '۱ تا ۷ سال',
    title: 'سه‌چرخه و دوچرخه',
    subtitle: 'تعادلی، سایبان‌دار و سایز ۱۶',
    categoryId: 'bicycles',
    image: kidsBicycleImg,
    surfaceGradient: 'from-[#433994] via-[#6549b3] to-[#a958b3]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-ezmir-cars', name: 'ماشین‌های کوپه', subtitle: 'طراحی اسپرت و کلاسیک' },
  { id: 'b-ezmir-4x4', name: 'شاسی‌بلند ۴×۴', subtitle: 'قدرت بالا برای پارک' },
  { id: 'b-ezmir-moto', name: 'موتورهای ریس', subtitle: 'چرخ کمکی و LED' },
  { id: 'b-ezmir-atv', name: 'چهارچرخ ATV', subtitle: 'پایداری و تعادل عالی' },
  { id: 'b-ezmir-scooter', name: 'اسکوتر تاشو', subtitle: 'سبک و باتری لیتیومی' },
  { id: 'b-ezmir-hover', name: 'هاوربرد هوشمند', subtitle: 'سیستم خودتراز' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-ezmir-trike', name: 'سه‌چرخه سایبان‌دار', subtitle: 'دسته کنترل والدین' },
  { id: 'b-ezmir-balance', name: 'دوچرخه تعادلی', subtitle: 'آموزش حفظ تعادل' },
  { id: 'b-ezmir-bike16', name: 'دوچرخه سایز ۱۶', subtitle: 'ایمن با قاب زنجیر' },
  { id: 'b-ezmir-remote', name: 'ریموت ۲.۴G', subtitle: 'هدایت کامل والدین' },
  { id: 'b-ezmir-eva', name: 'لاستیک نرم EVA', subtitle: 'بی‌صدا و بادوام' },
  { id: 'b-ezmir-soft', name: 'استارت نرم', subtitle: 'حرکت ایمن بدون تکان' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cars',
    title: 'ماشین‌های شارژی ۲ و ۴ موتوره',
    subtitle: 'دارای کمربند ایمنی، استارت نرم و ریموت کنترل والدین',
    categoryId: 'rideon_cars',
    image: rideonSuvImg,
  },
  {
    id: 'spot-trikes',
    title: 'سه‌چرخه و دوچرخه‌های کودک',
    subtitle: 'همراه رشد کودک از ۱ تا ۷ سالگی با ایمنی استاندارد',
    categoryId: 'tricycles',
    image: kidsTricycleSvg,
  },
];
