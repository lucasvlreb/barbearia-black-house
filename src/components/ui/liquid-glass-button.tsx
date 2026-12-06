
import * as React from "react";
import { cn } from "@/lib/utils";

interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  asChild?: boolean;
}

export const LiquidButton = React.forwardRef<
  HTMLButtonElement,
  LiquidButtonProps
>(({ className, children, href, ...props }, ref) => {
  const content = (
    <>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-white/5 to-transparent opacity-70" />

      <span className="pointer-events-none absolute inset-[1px] rounded-full border border-[#dfb77f]/50" />

      <span className="pointer-events-none absolute -inset-full -translate-x-full rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
    </>
  );

  const styles = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full",
    "bg-gradient-to-b from-[#d4ad78] via-[#b88b53] to-[#89633b]",
    "px-7 py-4 text-xs font-bold tracking-[0.16em] text-[#17120c]",
    "shadow-[0_8px_30px_rgba(196,154,98,0.22)]",
    "transition-all duration-500 ease-out",
    "hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(196,154,98,0.35)]",
    "active:scale-[0.97]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb77f] focus-visible:ring-offset-4 focus-visible:ring-offset-[#11110f]",
    className
  );

  if (href) {
    return (
      <a href={href} className={styles}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} className={styles} {...props}>
      {content}
    </button>
  );
});

LiquidButton.displayName = "LiquidButton";
