import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  magnetic?: boolean;
  external?: boolean;
  className?: string;
};

const styles = {
  primary: "bg-ink text-bg hover:bg-accent hover:text-ink [.theme-dark_&]:bg-white [.theme-dark_&]:text-ink",
  ghost: "border border-current hover:bg-ink hover:text-bg [.theme-dark_&]:hover:bg-white [.theme-dark_&]:hover:text-ink",
};

export function Button({ href, children, variant = "primary", magnetic, external, className = "" }: Props) {
  const cls = `group inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium transition-[color,background-color,border-color,scale] duration-200 ease-snappy active:scale-[0.97] ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 ease-snappy group-hover:rotate-45" />
    </>
  );
  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
