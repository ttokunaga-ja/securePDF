import { describe, expect, it } from 'vitest'

import { resolveCanvasOutputScale } from './canvasScale'

describe('resolveCanvasOutputScale', () => {
  it('uses the preferred scale for normal preview-sized canvases', () => {
    expect(resolveCanvasOutputScale(800, 1100, 2)).toBe(2)
  })

  it('falls back to 1 for invalid or subpixel preferred scales', () => {
    expect(resolveCanvasOutputScale(800, 1100, Number.NaN)).toBe(1)
    expect(resolveCanvasOutputScale(800, 1100, 0.75)).toBe(1)
  })

  it('caps very high device pixel ratios', () => {
    expect(resolveCanvasOutputScale(800, 1100, 8)).toBe(3)
  })

  it('reduces the output scale before the backing canvas gets too large', () => {
    expect(resolveCanvasOutputScale(3000, 2000, 3)).toBeCloseTo(Math.sqrt(16_777_216 / 6_000_000))
  })
})
