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

/** Inline script for <head>: decides before first paint whether the preloader runs. Mirrors shouldShowPreloader. */
export const preloaderScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('wm:preloaded')===null)document.documentElement.classList.add('preload')}catch(e){}`;
