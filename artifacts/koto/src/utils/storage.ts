const PREFIX = 'koto:';

export function storageGet<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/** False when the browser refused: the site's storage is full or blocked. The old value is still there. */
export function storageSet<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function storageRemove(key: string): void {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // ignore
  }
}

/** Removes every key of the app but the ones in `except`. */
export function storageClear(except: readonly string[] = []): void {
  try {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX) && !except.includes(k.slice(PREFIX.length)));
    keys.forEach(k => localStorage.removeItem(k));
  } catch {
    // ignore
  }
}
