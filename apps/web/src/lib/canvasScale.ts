const MAX_CANVAS_OUTPUT_SCALE = 3
const MAX_CANVAS_PIXELS = 16_777_216

function normalizeOutputScale(scale: number): number {
  if (!Number.isFinite(scale) || scale < 1) return 1
  return Math.min(scale, MAX_CANVAS_OUTPUT_SCALE)
}

export function preferredCanvasOutputScale(): number {
  if (typeof window === 'undefined') return 1
  return normalizeOutputScale(window.devicePixelRatio)
}

export function resolveCanvasOutputScale(
  cssWidth: number,
  cssHeight: number,
  preferredScale = preferredCanvasOutputScale(),
): number {
  const outputScale = normalizeOutputScale(preferredScale)
  const cssPixels = cssWidth * cssHeight

  if (!Number.isFinite(cssPixels) || cssPixels <= 0) return outputScale

  const maxScaleByArea = Math.sqrt(MAX_CANVAS_PIXELS / cssPixels)
  return Math.max(1, Math.min(outputScale, maxScaleByArea))
}
