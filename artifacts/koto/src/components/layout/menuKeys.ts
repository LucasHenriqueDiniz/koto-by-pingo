/**
 * How the account's menu answers the keyboard and the pointer, as the one of pingoestudos.com does (`AccountMenu`,
 * `account-ui.web.tsx` in `concursos-app`). Apart from the component, so that it is tested without a page.
 */

interface Focusable {
  focus(): void;
}

interface MenuHost {
  addEventListener(type: 'pointerdown' | 'keydown', listener: (event: Event) => void): void;
  removeEventListener(type: 'pointerdown' | 'keydown', listener: (event: Event) => void): void;
}

/** While the menu is open: Esc closes it and gives the focus back to its button, a press outside closes it. */
export function watchMenu(
  host: MenuHost,
  box: { contains(node: Node): boolean } | null,
  button: Focusable | null,
  close: () => void,
): () => void {
  const onPointer = (event: Event) => {
    if (!box?.contains(event.target as Node)) close();
  };
  const onKey = (event: Event) => {
    if ((event as KeyboardEvent).key !== 'Escape') return;
    close();
    button?.focus();
  };
  host.addEventListener('pointerdown', onPointer);
  host.addEventListener('keydown', onKey);
  return () => {
    host.removeEventListener('pointerdown', onPointer);
    host.removeEventListener('keydown', onKey);
  };
}

/** The item the arrows go to, round and round; null for another key. */
export function itemAfter<T>(items: readonly T[], current: T | null, key: string): T | null {
  if (key !== 'ArrowDown' && key !== 'ArrowUp') return null;
  const index = current === null ? -1 : items.indexOf(current);
  return items[(index + (key === 'ArrowDown' ? 1 : items.length - 1)) % items.length] ?? null;
}
