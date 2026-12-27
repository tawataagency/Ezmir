export type CategoryId =
  | 'all'
  | 'rideon_cars'
  | 'rideon_motos'
  | 'scooters'
  | 'tricycles'
  | 'bicycles';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام ماشین‌ها و موتورهای شارژی، اسکوتر، سه‌چرخه و دوچرخه کودک در ازمیر',
  },
  {
    id: 'rideon_cars',
    title: 'ماشین شارژی کودک',
    shortTitle: 'ماشین شارژی',
    description: 'مدل‌های کوپه اسپرت، شاسی‌بلند ۴×۴ و کلاسیک با ریموت کنترل والدین',
  },
  {
    id: 'rideon_motos',
    title: 'موتور شارژی کودک',
    shortTitle: 'موتور شارژی',
    description: 'موتورهای ریس، کراس و چهارچرخ شارژی (ATV) همراه چرخ کمکی',
  },
  {
    id: 'scooters',
    title: 'اسکوتر شارژی',
    shortTitle: 'اسکوتر',
    description: 'اسکوترهای برقی تاشو و هاوربردهای هوشمند با نورپردازی LED',
  },
  {
    id: 'tricycles',
    title: 'سه‌چرخه کودک',
    shortTitle: 'سه‌چرخه',
    description: 'سه‌چرخه‌های سایبان‌دار دسته هدایت والدین مناسب سال‌های نخست',
  },
  {
    id: 'bicycles',
    title: 'دوچرخه کودک',
    shortTitle: 'دوچرخه',
    description: 'دوچرخه‌های تعادلی و سایزهای ۱۶ با محافظ زنجیر و چرخ کمکی',
  },
];
