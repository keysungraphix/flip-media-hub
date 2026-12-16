import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { IconKey } from "@/types/content";

/**
 * Dimensional service icon: three stacked plates in CSS 3D that separate on hover/focus —
 * a miniature of the Flip Engine. No WebGL needed.
 */
export function ServiceGlyph({ icon, size = "md", className }: { icon: IconKey; size?: "md" | "lg"; className?: string }) {
  const box = size === "lg" ? "size-48 sm:size-64" : "size-24";
  const iconSize = size === "lg" ? "size-14 sm:size-16" : "size-7";
  return (
    <div aria-hidden="true" className={cn("relative [perspective:700px]", box, className)}>
      <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-flip)] [transform-style:preserve-3d] [transform:rotateX(56deg)_rotateZ(-40deg)] group-hover:[transform:rotateX(50deg)_rotateZ(-28deg)] group-focus-visible:[transform:rotateX(50deg)_rotateZ(-28deg)]">
        <span className="absolute inset-[14%] rounded-[22%] border border-lime/15 bg-abyss shadow-[0_30px_40px_-10px_rgba(0,0,0,0.7)] transition-transform duration-700 ease-[var(--ease-flip)] [transform:translateZ(0px)] group-hover:[transform:translateZ(-8px)]" />
        <span className="absolute inset-[14%] rounded-[22%] border border-lime/25 bg-teal/90 transition-transform duration-700 ease-[var(--ease-flip)] [transform:translateZ(10px)] group-hover:[transform:translateZ(16px)]" />
        <span className="absolute inset-[14%] grid place-items-center rounded-[22%] border border-lime/60 bg-[linear-gradient(145deg,#145158,#00272b)] shadow-[0_0_34px_-6px_rgba(219,249,93,0.45)] transition-[transform,box-shadow] duration-700 ease-[var(--ease-flip)] [transform:translateZ(20px)] group-hover:shadow-[0_0_46px_-4px_rgba(219,249,93,0.7)] group-hover:[transform:translateZ(40px)]">
          <Icon name={icon} className={cn("text-lime", iconSize)} strokeWidth={1.75} />
        </span>
      </div>
    </div>
  );
}
