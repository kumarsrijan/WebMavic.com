export function Tag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`label inline-flex items-center rounded-full border border-line px-3 py-1.5 ${className}`}>
      {children}
    </span>
  );
}
