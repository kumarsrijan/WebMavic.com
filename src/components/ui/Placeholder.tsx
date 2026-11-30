/** Marks content that still needs a real value. Edit src/content/site.ts to remove. */
export function Placeholder({ label = "Placeholder" }: { label?: string }) {
  return (
    <span className="label inline-flex items-center gap-1.5 rounded-sm bg-accent px-1.5 py-0.5 text-[10px] text-white">
      {label}
    </span>
  );
}
