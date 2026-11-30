export function SystemLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`label text-muted ${className}`}>{children}</span>;
}
