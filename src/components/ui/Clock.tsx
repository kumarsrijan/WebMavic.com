"use client";
import { useEffect, useState } from "react";
import { formatIST } from "@/lib/ist";

/** Live IST time. Empty on the server to avoid a hydration mismatch. */
export function Clock({ className }: { className?: string }) {
  const [now, setNow] = useState<string>("");
  useEffect(() => {
    const tick = () => setNow(formatIST(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <time className={className} suppressHydrationWarning>
      {now || "—— IST"}
    </time>
  );
}
