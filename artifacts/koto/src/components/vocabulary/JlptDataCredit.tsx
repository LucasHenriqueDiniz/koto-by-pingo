import { Link } from 'wouter';
import { useStrings } from '../../contexts/LocaleContext';

/**
 * The acknowledgement the EDRDG licence asks for on every screen that shows JMdict or KANJIDIC data
 * (§3, https://www.edrdg.org/edrdg/licence.html). The full statement and its links are on /creditos.
 */
export function JlptDataCredit() {
  const t = useStrings().jlpt.list;
  return (
    <p className="text-[13px] font-semibold text-(--color-text-secondary) leading-relaxed" data-testid="jlpt-data-credit">
      {t.dataCredit}{' '}
      <Link href="/creditos" className="font-extrabold text-pg-sky-ink underline underline-offset-2">
        {t.dataCreditLink}
      </Link>
    </p>
  );
}
