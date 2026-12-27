import { useEffect } from 'react';
import { X, MapPin, Phone, Instagram, Info } from 'lucide-react';
import { BRAND } from '../data/brand';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

export function PreviewInfoModal() {
  const { isPreviewInfoOpen, setIsPreviewInfoOpen } = useStore();

  useEffect(() => {
    if (!isPreviewInfoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsPreviewInfoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isPreviewInfoOpen, setIsPreviewInfoOpen]);

  if (!isPreviewInfoOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="اطلاعات بازرگانی اتومبیل کودک ازمیر"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsPreviewInfoOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[var(--brand-surface)] text-[var(--brand-text)] rounded-3xl shadow-2xl border border-[var(--brand-border)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 bg-gradient-to-l from-[#5e3fa2] to-[#9b4ca8] text-white flex items-center justify-between">
          <BrandLogo tone="light" />
          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-sm text-[var(--brand-muted)] leading-relaxed">
            {BRAND.description}
          </p>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
              <MapPin className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[var(--brand-text)]">نشانی فروشگاه ({BRAND.contact.manager})</p>
                <p className="text-[var(--brand-muted)] mt-0.5">{BRAND.contact.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${BRAND.contact.phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-2 p-3 rounded-2xl bg-[var(--brand-surface-alt)] hover:bg-[var(--brand-primary-soft)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--brand-primary)] shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-[var(--brand-text)]">تلفن تماس</p>
                  <p dir="ltr" className="text-[var(--brand-muted)] tabular-nums truncate">
                    {BRAND.contact.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[var(--brand-surface-alt)]">
                <Instagram className="w-4 h-4 text-[var(--brand-accent)] shrink-0" />
                <div className="min-w-0">
                  <p className="font-bold text-[var(--brand-text)]">اینستاگرام</p>
                  <p dir="ltr" className="text-[var(--brand-muted)] truncate">
                    @{BRAND.contact.instagram}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-2xl border border-[var(--brand-border)] bg-[var(--brand-background)]">
              <Info className="w-4 h-4 text-[var(--brand-secondary)] shrink-0 mt-0.5" />
              <p className="text-[var(--brand-muted)] leading-relaxed">
                {BRAND.previewNotice}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPreviewInfoOpen(false)}
            className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
}
