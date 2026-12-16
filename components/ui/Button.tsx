import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-3 rounded-full font-semibold tracking-tight transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-[var(--ease-flip)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-lime text-abyss shadow-[0_0_0_1px_rgba(219,249,93,0.4),0_18px_40px_-18px_rgba(219,249,93,0.55)] hover:shadow-[0_0_0_1px_rgba(219,249,93,0.7),0_22px_50px_-16px_rgba(219,249,93,0.7)]",
  secondary:
    "border border-white/20 bg-white/[0.03] text-white backdrop-blur-md hover:border-lime/60 hover:bg-lime/[0.06]",
  ghost: "text-lime underline-offset-8 hover:underline",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 text-[0.95rem]",
  lg: "min-h-14 text-base",
};

/** Padding is chosen as a whole (never px + pr overrides) so utility order can't conflict. */
const padding: Record<Size, { icon: string; plain: string }> = {
  md: { icon: "pl-6 pr-2.5", plain: "px-6" },
  lg: { icon: "pl-7 pr-2.5 sm:pl-8", plain: "px-7 sm:px-8" },
};

function pad(size: Size, variant: Variant, icon: ReactNode | false | undefined) {
  if (variant === "ghost") return "";
  return icon === false ? padding[size].plain : padding[size].icon;
}

interface Common {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode | false;
  children: string;
  className?: string;
  /** Analytics event name dispatched by the global click tracker. */
  track?: string;
  trackLabel?: string;
}

function Label({ children, icon, variant }: { children: string; icon?: ReactNode | false; variant: Variant }) {
  return (
    <>
      <span className="roll" aria-hidden="true">
        <span>{children}</span>
        <span>{children}</span>
      </span>
      <span className="sr-only">{children}</span>
      {icon !== false && variant !== "ghost" && (
        <span
          aria-hidden="true"
          className={cn(
            "grid size-7 place-items-center rounded-full transition-transform duration-500 ease-[var(--ease-flip)] group-hover/btn:rotate-45",
            variant === "primary" ? "bg-abyss text-lime" : "bg-lime text-abyss",
          )}
        >
          {icon ?? <ArrowUpRight className="size-4" strokeWidth={2.5} />}
        </span>
      )}
    </>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  track,
  trackLabel,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "children" | "className">) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], pad(size, variant, icon), className)}
      data-track={track}
      data-track-label={trackLabel ?? children}
      {...rest}
    >
      <Label icon={icon} variant={variant}>
        {children}
      </Label>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  track,
  trackLabel,
  ...rest
}: Common & Omit<ComponentProps<"button">, "children" | "className">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], pad(size, variant, icon), className)}
      data-track={track}
      data-track-label={trackLabel ?? children}
      {...rest}
    >
      <Label icon={icon} variant={variant}>
        {children}
      </Label>
    </button>
  );
}
