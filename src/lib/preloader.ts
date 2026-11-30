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
// Desktop only: on phones/touch the preloader would just delay the first paint.
// `?splash` in the URL replays it on demand (preview). Reduced motion always wins.
export const preloaderScript = `try{if(matchMedia('(pointer: fine) and (min-width: 768px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&(location.search.indexOf('splash')>-1||sessionStorage.getItem('wm:preloaded')===null))document.documentElement.classList.add('preload')}catch(e){}`;
