export function cn(...classes: Array<string | false | null | undefined | 0 | 0n>) {
  return classes.filter(Boolean).join(" ");
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export const showContentFlags =
  process.env.NEXT_PUBLIC_SHOW_CONTENT_FLAGS === "true" || process.env.NODE_ENV === "development";
