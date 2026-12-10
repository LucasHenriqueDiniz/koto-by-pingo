const DEFAULT_TITLE = 'Koto by Pingo — Treine japonês com kana, vocabulário e simulados';
const DEFAULT_DESC = 'Treine japonês em sessões rápidas com kana, vocabulário, escuta, progresso e simulados estilo JLPT.';

/** The document title a page gets: its own name plus the brand, or the default. */
export function pageTitle(title?: string): string {
  return title ? `${title} — Koto by Pingo` : DEFAULT_TITLE;
}

export function pageDescription(description?: string): string {
  return description || DEFAULT_DESC;
}

export function updatePageSEO(title?: string, description?: string): void {
  document.title = pageTitle(title);
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', pageDescription(description));
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', document.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', pageDescription(description));
}
