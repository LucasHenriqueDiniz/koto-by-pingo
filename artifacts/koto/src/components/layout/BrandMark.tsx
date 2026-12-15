import { BRAND_ICON } from '@/constants/brand';

interface BrandMarkProps {
  /** Width and height in CSS pixels. */
  size: number;
  /** Empty when the name is written beside the mark, which is everywhere but the collapsed sidebar. */
  alt?: string;
  className?: string;
}

/** The app's mark: Pingo's head on the brand red, with rounded corners. */
export function BrandMark({ size, alt = '', className = '' }: BrandMarkProps) {
  return (
    <img
      src={BRAND_ICON}
      width={size}
      height={size}
      alt={alt}
      className={`rounded-lg flex-shrink-0 ${className}`}
    />
  );
}
