import { showContentFlags } from "@/lib/utils";
import type { VerificationStatus } from "@/types/content";

/**
 * Visible only in development or when NEXT_PUBLIC_SHOW_CONTENT_FLAGS=true (staging),
 * so the client can review which results still need evidence before launch.
 */
export function ProvisionalBadge({ status }: { status: VerificationStatus }) {
  if (status === "verified" || !showContentFlags) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-xs font-semibold text-amber-200">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-300" />
      Provisional results — awaiting client verification
    </span>
  );
}
