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
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 border border-black/10 ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
          style={{ backgroundColor: BRAND.logoBgHex }}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>

        <span className="flex flex-col leading-none text-right">
          <span
            className={`font-extrabold tracking-tight whitespace-nowrap ${
              compact ? 'text-sm' : 'text-base sm:text-lg'
            } ${isLightText ? 'text-[#fbf7f3]' : 'text-[var(--brand-text)]'}`}
          >
            {BRAND.persianName}
          </span>
          {!compact && (
            <span
              dir="ltr"
              className={`font-editorial text-[11px] font-semibold tracking-[0.16em] mt-1 whitespace-nowrap ${
                isLightText ? 'text-[#dfd0c2]' : 'text-[var(--brand-muted)]'
              }`}
            >
              {BRAND.latinName}
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col leading-none text-right shrink-0 select-none">
      <span
        className={`font-extrabold tracking-tight ${
          compact ? 'text-base' : 'text-lg'
        } ${isLightText ? 'text-[#fbf7f3]' : 'text-[var(--brand-text)]'}`}
      >
        {BRAND.persianName}
      </span>
      {!compact && (
        <span
          dir="ltr"
          className={`font-editorial text-[11px] font-semibold tracking-[0.16em] mt-1 ${
            isLightText ? 'text-[#dfd0c2]' : 'text-[var(--brand-muted)]'
          }`}
        >
          {BRAND.latinName}
        </span>
      )}
    </span>
  );
}
