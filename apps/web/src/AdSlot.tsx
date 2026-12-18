export function AdSlot({ top = false }: { top?: boolean }) {
  const slot = (
    top ? import.meta.env.VITE_ADSENSE_SLOT_TOP : import.meta.env.VITE_ADSENSE_SLOT
  )?.trim()
  if (!slot || !/^\d{10}$/.test(slot)) return null
  return <template data-ad-placement={top ? 'home-top' : 'home-bottom'} data-ad-slot={slot} />
}
