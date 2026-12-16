/** Client-only capability checks used to decide between WebGL and the CSS fallback. */

/**
 * True when hardware-accelerated WebGL is available. Software renderers (SwiftShader,
 * llvmpipe, Microsoft Basic Render…) can run WebGL but block the main thread on every
 * frame, so they get the CSS fallback instead.
 */
export function supportsWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
};

/** True when the device is likely to struggle with a continuous WebGL scene. */
export function isLowPowerDevice() {
  if (typeof navigator === "undefined") return true;
  const nav = navigator as NavigatorWithHints;
  if (nav.connection?.saveData) return true;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency < 4) return true;
  return false;
}

/**
 * The full 3D hero is reserved for larger screens with hardware-accelerated WebGL.
 * Append `?engine=force` to a URL to bypass the device checks (QA / screenshots).
 */
export function canRunHeroScene() {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).get("engine") === "force") return true;
  const largeScreen = window.matchMedia("(min-width: 1024px)").matches;
  return largeScreen && !prefersReducedMotion() && !isLowPowerDevice() && supportsWebGL();
}
