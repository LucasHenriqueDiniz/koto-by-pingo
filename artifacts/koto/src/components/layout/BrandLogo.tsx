import { BRAND_WORD } from '@/constants/brand';
import { FAMILY_MARK, THIS_AREA } from '@/family/family';

/**
 * The family's logo: Pingo's head on this area's colour and the red word "Pingo" (family/shell.css). It goes inside a
 * `pg-logo` link that carries the name in its aria-label, so the image has no alt text of its own, and that takes the
 * colour from `colourOf(THIS_AREA)`. `tag` writes the area after it where there is no menu to open: the footer and the
 * sign-in page. In the header the tag is <AreaSwitch>.
 */
export function BrandLogo({ tag = false }: { tag?: boolean }) {
  return (
    <>
      <img src={FAMILY_MARK} width={96} height={96} alt="" />
      <span className="pg-logo-word">{BRAND_WORD}</span>
      {tag && <span className="pg-switch-name" data-still="">{THIS_AREA.name}</span>}
    </>
  );
}
