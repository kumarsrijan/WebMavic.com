"use client";

import { useRef, useState } from "react";

/** Autoplays muted (browsers require it); the button turns the narration on. */
export function ReelVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    const next = !sound;
    v.muted = !next;
    if (next) {
      v.currentTime = 0;
      void v.play();
    }
    setSound(next);
  }

  return (
    <>
      <video
        ref={ref}
        className="h-full w-full bg-black object-contain"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={label}
      />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={sound}
        className="absolute bottom-4 right-4 z-10 rounded-full border border-white/40 bg-black/60 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white backdrop-blur transition-colors hover:bg-black/80 md:bottom-6 md:right-6"
      >
        {sound ? "Sound off" : "Sound on"}
      </button>
    </>
  );
}
