/** About what Chrome gives a site: 5 MB, counted in characters of keys and values. */
const CHROME_QUOTA = 5 * 1024 * 1024;

/**
 * localStorage for tests, with a quota. Like the browser's, it lists its keys as own properties, keeps the
 * old value when a write is refused, and accepts a value shorter than the old one even when it is full.
 */
export class FakeStorage {
  [key: string]: unknown;
  readonly #quota: number;
  #writesLeft = Infinity;

  constructor(content: Record<string, unknown> = {}, quota = CHROME_QUOTA) {
    this.#quota = quota;
    for (const [key, value] of Object.entries(content)) this.setItem(key, JSON.stringify(value));
  }

  getItem(key: string): string | null {
    return Object.hasOwn(this, key) ? (this[key] as string) : null;
  }

  setItem(key: string, value: string): void {
    const old = this.getItem(key);
    const growth = value.length - (old === null ? -key.length : old.length);
    if (this.#writesLeft <= 0 || (growth > 0 && usedBy(this) + growth > this.#quota)) {
      throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');
    }
    this.#writesLeft -= 1;
    this[key] = value;
  }

  removeItem(key: string): void {
    delete this[key];
  }

  /** Refuses every write after the next `count`, as if the page had been killed there. */
  stopAfter(count: number): void {
    this.#writesLeft = count;
  }

  /** Takes all the room that is left, as issue #61 does from the console. */
  fill(): void {
    this.setItem('fill', '');
    this.setItem('fill', 'x'.repeat(this.#quota - usedBy(this)));
  }
}

export function usedBy(storage: FakeStorage): number {
  return Object.entries(storage).reduce((sum, [key, value]) => sum + key.length + (value as string).length, 0);
}

/** Everything stored, parsed. */
export function contentOf(storage: FakeStorage): Record<string, any> {
  return Object.fromEntries(Object.entries(storage).filter(([key]) => key !== 'fill').map(([key, value]) => [key, JSON.parse(value as string)]));
}
