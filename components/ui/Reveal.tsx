"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";

/**
 * Lightweight scroll reveal. One shared IntersectionObserver for the whole page; the
 * hidden state lives in CSS (only applied when scripting is enabled and motion is allowed),
 * so content is never lost if JavaScript fails.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  return observer;
}

interface RevealProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "id"> {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  variant?: "rise" | "flip";
  id?: string;
}

export function Reveal({ children, as: Tag = "div", className, delay = 0, variant = "rise", id, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el || !io) return;
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag
      {...rest}
      ref={ref}
      id={id}
      data-reveal={variant === "flip" ? "flip" : ""}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
