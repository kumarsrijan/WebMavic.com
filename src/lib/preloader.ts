const KEY = "wm:preloaded";

export function shouldShowPreloader(storage: Pick<Storage, "getItem"> | null, reduced: boolean): boolean {
  if (reduced || !storage) return false;
  try {
    return storage.getItem(KEY) === null;
  } catch {
    return false; // storage blocked: skip rather than replay on every page
  }
}

export function markPreloaderSeen(storage: Pick<Storage, "setItem"> | null): void {
  try {
    storage?.setItem(KEY, "1");
  } catch {
    /* storage blocked — nothing to remember */
  }
}
