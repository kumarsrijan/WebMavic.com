/** Mono uppercase meta label. Muted unless the caller passes its own text colour. */
export function SystemLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const tone = /(^|\s)text-(?!\[)/.test(className) ? "" : "text-muted";
  return <span className={`label ${tone} ${className}`}>{children}</span>;
}
