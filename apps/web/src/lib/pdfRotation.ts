export type QuarterTurn = 0 | 90 | 180 | 270

export function normalizeQuarterTurn(degrees: number): QuarterTurn {
  const normalized = ((degrees % 360) + 360) % 360
  if (normalized === 90 || normalized === 180 || normalized === 270) return normalized
  return 0
}

export function resolvePageDisplayRotation(pageRotation: number, uiRotation: number): QuarterTurn {
  return normalizeQuarterTurn(pageRotation + uiRotation)
}
