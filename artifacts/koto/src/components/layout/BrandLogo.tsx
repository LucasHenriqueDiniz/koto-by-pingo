import { BRAND_LOGO_ICON, BRAND_TAG, BRAND_WORD } from '@/constants/brand';

/**
 * The family's logo: Pingo's head on red, the red word "Pingo" and the product in a black tag,
 * as on pingoestudos.com ("Pingo ENEM", "Pingo CNH"). It is decoration inside a link that carries
 * the name in its aria-label, so the image has no alt text of its own.
 */
export function BrandLogo({ compact = false, onDark = false }: { compact?: boolean; onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src={BRAND_LOGO_ICON}
        width={96}
        height={96}
        alt=""
        className="size-[38px] lg:size-11 rounded-[12px] lg:rounded-[14px] shadow-[0_3px_0_var(--pg-red-edge)] flex-shrink-0"
      />
      {!compact && (
        <>
          <span className={`${onDark ? 'text-white' : 'text-pg-red'} text-[26px] lg:text-[30px] font-black tracking-[-0.03em] leading-none`}>
            {BRAND_WORD}
          </span>
          <span
            className={`rounded-[8px] px-2 pt-1 pb-[3px] text-xs font-black uppercase tracking-[0.1em] leading-[1.2] ${
              onDark ? 'bg-pg-red text-white' : 'bg-[#0f1115] text-white dark:bg-white dark:text-[#0f1115]'
            }`}
          >
            {BRAND_TAG}
          </span>
        </>
      )}
    </span>
  );
}
