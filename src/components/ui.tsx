import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Buton / link stilizat cu variante */
type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "ghost";
} & ({ href: string } & Omit<ComponentProps<typeof Link>, "className">);

export function Button({ children, variant = "primary", href, ...rest }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300";
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-azure-300 to-azure-500 text-cosmos-950 shadow-glow hover:from-azure-200 hover:to-azure-400 hover:-translate-y-0.5"
      : "border border-white/15 text-ink-100 hover:border-azure-500/50 hover:text-azure-300";
  return (
    <Link href={href} className={`${base} ${styles}`} {...rest}>
      {children}
    </Link>
  );
}

/** Etichetă mică deasupra titlurilor de secțiune */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="text-xs font-medium uppercase tracking-[0.3em] text-azure-500">
      {children}
    </span>
  );
}

/** Titlu de secțiune serif */
export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-serif text-3xl font-semibold leading-tight text-ink-50 sm:text-4xl ${className}`}
    >
      {children}
    </h2>
  );
}

/** Separator decorativ cu stea centrală */
export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`divider-star ${className}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0">
        <path
          d="M12 3l1.4 5.1L18 9l-4.2 2.4L14.5 17 12 14l-2.5 3 .7-5.6L6 9l4.6-.9z"
          fill="#38bdf8"
        />
      </svg>
    </div>
  );
}
