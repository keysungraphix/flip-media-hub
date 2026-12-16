import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { cn } from "@/lib/utils";

/**
 * The original logo artwork, displayed unaltered. Its background is exactly the brand
 * ink (#00272B), so it sits seamlessly on the page; depth comes from CSS lighting only.
 */
export function Logo({ className, withWordmark = true, priority = false }: { className?: string; withWordmark?: boolean; priority?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("group/logo inline-flex min-w-0 items-center gap-2.5 rounded-xl xs:gap-3", className)}
      aria-label={`${company.name} — Home`}
    >
      <span className="relative block size-10 shrink-0 xs:size-11 overflow-hidden rounded-xl bg-ink shadow-[0_0_0_1px_rgba(219,249,93,0.18),0_10px_30px_-10px_rgba(219,249,93,0.45)] transition-shadow duration-500 group-hover/logo:shadow-[0_0_0_1px_rgba(219,249,93,0.45),0_10px_36px_-8px_rgba(219,249,93,0.6)]">
        <Image
          src={company.logo.src}
          alt=""
          width={88}
          height={88}
          priority={priority}
          className="size-full scale-[1.32] object-contain"
        />
      </span>
      {withWordmark && (
        <span className="whitespace-nowrap font-display text-[0.92rem] font-bold leading-none tracking-tight text-white xs:text-[1.05rem]">
          The Flip <span className="text-lime">Media</span> Hub
        </span>
      )}
    </Link>
  );
}
