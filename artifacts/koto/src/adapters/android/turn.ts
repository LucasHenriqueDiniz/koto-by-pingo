/**
 * A door that whoever wants to cover the screen waits at: open outside a drill, closed during one,
 * and closed until the app says which. `whenOpen` settles at once if it is open, or when it opens.
 */
export function createTurn() {
  let open = false;
  let waiting: (() => void)[] = [];
  return {
    set(next: boolean) {
      open = next;
      if (!open) return;
      const ready = waiting;
      waiting = [];
      ready.forEach(go => go());
    },
    isOpen: () => open,
    whenOpen: () => (open ? Promise.resolve() : new Promise<void>(resolve => waiting.push(resolve))),
  };
}
