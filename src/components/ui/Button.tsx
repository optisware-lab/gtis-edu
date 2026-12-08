import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "navy" | "outline" | "outline-light" | "ghost-light";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-[0.95rem] font-semibold tracking-tight transition-[transform,box-shadow,background-color,color] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] min-h-12";

const variants: Record<Variant, string> = {
  gold: "bg-gold-400 text-navy-950 shadow-[0_10px_30px_-12px_rgb(201_160_69/0.9)] hover:bg-gold-300 hover:shadow-[0_16px_40px_-14px_rgb(201_160_69/1)]",
  navy: "bg-navy-900 text-ivory-50 hover:bg-navy-800 shadow-soft",
  outline: "border border-navy-900/25 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-ivory-50",
  "outline-light": "border border-ivory-50/35 text-ivory-50 hover:border-gold-300 hover:text-gold-200",
  "ghost-light": "bg-white/10 text-ivory-50 backdrop-blur hover:bg-white/20",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  icon?: boolean;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

export function ButtonLink({ href, variant = "gold", children, icon = true, external, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const inner = (
    <>
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative grid h-5 w-5 place-items-center overflow-hidden">
          <ArrowUpRight
            aria-hidden="true"
            className="h-[18px] w-[18px] transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:-translate-y-4"
          />
          <ArrowUpRight
            aria-hidden="true"
            className="absolute h-[18px] w-[18px] -translate-x-4 translate-y-4 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      )}
    </>
  );

  if (external || /^(https?:|mailto:|tel:)/.test(href)) {
    const isWeb = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={cls}
        {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {inner}
        {isWeb && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
