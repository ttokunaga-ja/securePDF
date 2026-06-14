import { describe, expect, it } from 'vitest'

import { normalizeQuarterTurn, resolvePageDisplayRotation } from './pdfRotation'

describe('pdf rotation helpers', () => {
  it('keeps the source page rotation when the UI rotation is zero', () => {
    expect(resolvePageDisplayRotation(90, 0)).toBe(90)
  })

  it('applies UI rotation as a delta from the source page rotation', () => {
    expect(resolvePageDisplayRotation(90, 90)).toBe(180)
    expect(resolvePageDisplayRotation(90, 270)).toBe(0)
  })

  it('normalizes quarter turns into the PDF.js rotation range', () => {
    expect(normalizeQuarterTurn(-90)).toBe(270)
    expect(normalizeQuarterTurn(450)).toBe(90)
    expect(normalizeQuarterTurn(360)).toBe(0)
  })
})
