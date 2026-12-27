import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  if (BRAND.logoUrl) {
    return (
      <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
        <span
          className={`inline-flex items-center justify-center rounded-xl bg-white overflow-hidden shrink-0 ${
            compact ? 'px-2 py-1 h-9' : 'px-2.5 py-1 h-11 shadow-sm'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.fullName}
            className={`${
              compact ? 'h-7' : 'h-9'
            } w-auto max-w-[130px] object-contain`}
            referrerPolicy="no-referrer"
          />
        </span>
        {!compact && (
          <span className="hidden sm:flex flex-col leading-none text-right">
            <span
              className={`text-sm font-extrabold tracking-tight ${
                isLightText ? 'text-white' : 'text-[var(--brand-text)]'
              }`}
            >
              {BRAND.persianName}
            </span>
            <span
              dir="ltr"
              className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
                isLightText ? 'text-[#d9cff0]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          </span>
        )}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 ${
              isLightText ? 'text-[#d9cff0]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
