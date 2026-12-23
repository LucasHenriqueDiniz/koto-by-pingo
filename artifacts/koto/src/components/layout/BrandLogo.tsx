import { BRAND_LOGO_ICON, BRAND_TAG, BRAND_WORD } from '@/constants/brand';

/**
 * The logo: Pingo's head on red and the family's red word "Pingo", with the product written after it in the
 * notebook's hand. It is decoration inside a link that carries the name in its aria-label, so the image has no
 * alt text of its own. The word keeps the family's typeface, cut to its five letters (index.css, "Pingo Word").
 */
export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={BRAND_LOGO_ICON} width={96} height={96} alt="" className="size-9 lg:size-[42px] rounded-[10px] flex-shrink-0" />
      {!compact && (
        <>
          <span className="text-pg-red-ink text-[25px] lg:text-[28px] font-black tracking-[-0.03em] leading-none" style={{ fontFamily: "'Pingo Word', var(--app-font-sans)" }}>
            {BRAND_WORD}
          </span>
          <span className="font-hand text-[19px] lg:text-[21px] leading-none">{BRAND_TAG}</span>
        </>
      )}
    </span>
  );
}
