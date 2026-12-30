/** The letter in the person's red circle: of their name, or of their e-mail, as pingoestudos.com picks it. */
export function initialOf(name: string | null | undefined, email: string | null | undefined): string {
  const source = (name ?? '').trim() || (email ?? '').trim();
  return source.match(/\p{L}|\d/u)?.[0].toLocaleUpperCase('pt-BR') ?? '';
}
