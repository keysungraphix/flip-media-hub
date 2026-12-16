import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CaseCategory, CaseImage } from "@/types/content";

/**
 * Case-study imagery. When the client supplies real project images (`heroImage`), they're
 * used (next/image → AVIF/WebP). Until then an art-directed, category-specific illustration
 * is shown — clearly abstract, never presented as client work.
 */
const labels: Record<CaseCategory, string> = {
  Social: "Abstract illustration of a social media campaign: a grid of posts with a rising engagement line",
  Web: "Abstract illustration of a website redesign: a browser window with a highlighted conversion button",
  Branding: "Abstract illustration of a brand identity system: geometric shapes on a construction grid",
  Ads: "Abstract illustration of a paid advertising campaign: targeting rings narrowing into a funnel",
};

export function CaseVisual({
  category,
  image,
  className,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  category: CaseCategory;
  image?: CaseImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden", className)}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-[radial-gradient(120%_90%_at_80%_10%,#0f4b51_0%,#00272b_55%,#001a1c_100%)]", className)}>
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-50" />
      <svg role="img" aria-label={labels[category]} viewBox="0 0 400 250" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`fade-${category}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#DBF95D" stopOpacity="0.5" />
            <stop offset="1" stopColor="#DBF95D" stopOpacity="0" />
          </linearGradient>
        </defs>
        {category === "Social" && (
          <g>
            {Array.from({ length: 9 }).map((_, i) => {
              const x = 70 + (i % 3) * 58;
              const y = 38 + Math.floor(i / 3) * 58;
              const hot = i === 4 || i === 8;
              return (
                <rect key={i} x={x} y={y} width="50" height="50" rx="9" fill={hot ? "rgba(219,249,93,0.85)" : "rgba(255,255,255,0.06)"} stroke="rgba(219,249,93,0.25)" />
              );
            })}
            <path d="M40 215 C 120 205, 170 190, 230 150 S 330 70, 370 40" fill="none" stroke="#DBF95D" strokeWidth="3" strokeLinecap="round" />
            <path d="M40 215 C 120 205, 170 190, 230 150 S 330 70, 370 40 L370 250 L40 250 Z" fill={`url(#fade-${category})`} opacity="0.35" />
            <circle cx="370" cy="40" r="7" fill="#fff" />
            <circle cx="370" cy="40" r="15" fill="none" stroke="rgba(219,249,93,0.5)" strokeWidth="3" />
          </g>
        )}
        {category === "Web" && (
          <g>
            <rect x="60" y="35" width="280" height="180" rx="14" fill="rgba(0,26,28,0.7)" stroke="rgba(219,249,93,0.35)" />
            <line x1="60" y1="62" x2="340" y2="62" stroke="rgba(255,255,255,0.1)" />
            {[78, 96, 114].map((cx) => (
              <circle key={cx} cx={cx} cy="49" r="4.5" fill="rgba(255,255,255,0.25)" />
            ))}
            <rect x="84" y="86" width="150" height="16" rx="8" fill="rgba(255,255,255,0.55)" />
            <rect x="84" y="112" width="110" height="10" rx="5" fill="rgba(255,255,255,0.25)" />
            <rect x="84" y="130" width="130" height="10" rx="5" fill="rgba(255,255,255,0.2)" />
            <rect x="84" y="158" width="104" height="32" rx="16" fill="#DBF95D" />
            <rect x="250" y="86" width="66" height="104" rx="10" fill="rgba(219,249,93,0.1)" stroke="rgba(219,249,93,0.3)" />
            <path d="M178 178 l18 40 l6 -16 l16 -6 z" fill="#fff" stroke="#001A1C" strokeWidth="2" strokeLinejoin="round" />
          </g>
        )}
        {category === "Branding" && (
          <g>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={`v${i}`} x1={110 + i * 30} y1="20" x2={110 + i * 30} y2="230" stroke="rgba(219,249,93,0.1)" />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={`h${i}`} x1="80" y1={35 + i * 30} x2="320" y2={35 + i * 30} stroke="rgba(219,249,93,0.1)" />
            ))}
            <circle cx="200" cy="125" r="88" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 6" />
            <circle cx="200" cy="125" r="58" fill="none" stroke="rgba(219,249,93,0.35)" />
            <circle cx="182" cy="112" r="34" fill="#DBF95D" />
            <path d="M200 130 L254 130 L227 177 Z" fill="none" stroke="#DBF95D" strokeWidth="4" strokeLinejoin="round" />
            <rect x="140" y="158" width="44" height="18" rx="9" fill="rgba(255,255,255,0.7)" />
          </g>
        )}
        {category === "Ads" && (
          <g>
            {[96, 72, 48, 24].map((r, i) => (
              <circle key={r} cx="140" cy="125" r={r} fill={i === 3 ? "#DBF95D" : "none"} stroke="rgba(219,249,93,0.35)" strokeWidth={i === 3 ? 0 : 1.5} />
            ))}
            <line x1="140" y1="20" x2="140" y2="230" stroke="rgba(255,255,255,0.12)" />
            <line x1="35" y1="125" x2="245" y2="125" stroke="rgba(255,255,255,0.12)" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={270 + i * 6} y={60 + i * 36} width={100 - i * 12} height="26" rx="8" fill={i === 3 ? "#DBF95D" : `rgba(219,249,93,${0.12 + i * 0.12})`} />
            ))}
          </g>
        )}
      </svg>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-abyss/80 to-transparent" />
    </div>
  );
}
