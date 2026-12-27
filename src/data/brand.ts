import ezmirLogo from '../assets/images/ezmir_logo.png';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  accent: string;
  accentSoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandContact {
  city: string;
  address: string;
  phone: string;
  instagram: string;
  manager: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  fullName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  contact: BrandContact;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ezmir',
  persianName: 'ازمیر',
  fullName: 'بازرگانی اتومبیل کودک ازمیر',
  latinName: 'Ezmir',
  domainTitle: 'ماشین و موتور شارژی، اسکوتر، سه‌چرخه و دوچرخه کودک',
  slogan: 'شادی حرکت، به سبک کودک تو',
  description:
    'مرکز فروش برترین برندهای شارژی در اصفهان — عرضه تخصصی انواع ماشین و موتور شارژی کودک، اسکوترهای شارژی، سه‌چرخه و دوچرخه کودک با تمرکز بر کیفیت ساخت، ایمنی و تنوع مدل.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ مشخصات فنی، قیمت‌ها و موجودی درج‌شده روی محصولات نمایشی و نمونه هستند.',
  logoUrl: ezmirLogo,
  contact: {
    city: 'اصفهان',
    address: 'اصفهان، خیابان عبدالرزاق، نبش خیابان سنبلستان',
    phone: '031-34719377',
    instagram: 'ezmir.sarshoghi',
    manager: 'سرشوقی',
  },
  palette: {
    primary: '#6c4bc4',
    primaryHover: '#5a3aad',
    primarySoft: 'rgba(108, 75, 196, 0.12)',
    accent: '#d453a8',
    accentSoft: 'rgba(212, 83, 168, 0.12)',
    secondary: '#4355b9',
    background: '#faf9fd',
    surface: '#ffffff',
    surfaceAlt: '#f3effb',
    text: '#231c38',
    muted: '#696080',
    border: '#e7e1f4',
    dark: '#3d2c72',
    darkElevated: '#563e9e',
  },
  searchKeywords: [
    'ماشین شارژی',
    'شاسی‌بلند ۴×۴',
    'موتور شارژی',
    'اسکوتر شارژی',
    'سه‌چرخه کودک',
    'دوچرخه ۱۶',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-accent', palette.accent);
  root.style.setProperty('--brand-accent-soft', palette.accentSoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
