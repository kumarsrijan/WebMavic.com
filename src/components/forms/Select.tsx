"use client";
import { useEffect, useId, useRef, useState } from "react";

type Props = { id: string; name: string; label: string; options: string[]; value: string; onChange: (v: string) => void; placeholder?: string };

/** Themed dropdown (listbox) used in place of the browser's native select, so the open menu matches the site. */
export function Select({ id, name, label, options, value, onChange, placeholder = "Choose one" }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function toggle() {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen((o) => !o);
  }
  function pick(v: string) {
    onChange(v);
    setOpen(false);
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return toggle();
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : options.length - 1)) % options.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(options[active]);
    }
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}${value ? `: ${value}` : ""}`}
        onClick={toggle}
        className="flex w-full items-center justify-between gap-4 border-b border-line bg-transparent py-3 text-left text-[17px] outline-none transition-colors focus:border-current"
      >
        <span className={value ? "" : "opacity-40"}>{value || placeholder}</span>
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M2 5l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-auto rounded-[14px] border border-white/10 bg-[#111214] p-1.5 text-[#ECE8DF] shadow-[0_24px_60px_rgba(0,0,0,.45)]"
        >
          {options.map((o, i) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(o)}
              className={`flex cursor-pointer items-center justify-between rounded-[10px] px-3.5 py-2.5 text-[15px] ${i === active ? "bg-accent text-ink" : ""}`}
            >
              {o}
              {o === value && <span aria-hidden>✓</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
