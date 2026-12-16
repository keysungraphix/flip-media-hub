import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  size?: "lg" | "md";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  id,
  className,
  size = "lg",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow mb-5", align === "center" && "justify-center")}>{eyebrow}</p>}
      <Heading
        id={id}
        className={cn("font-bold text-white", size === "lg" ? "text-display-lg" : "text-display-md")}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("mt-5 text-lg leading-relaxed text-muted sm:text-xl", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
