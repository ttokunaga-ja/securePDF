import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { AdSlot } from './AdSlot'

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
})

it('keeps configured placement IDs inert while the editor can access sensitive data', () => {
  vi.stubEnv('VITE_ADSENSE_SLOT_TOP', '5228274233')
  vi.stubEnv('VITE_ADSENSE_SLOT', '9915971627')
  const { container } = render(
    <>
      <AdSlot top />
      <AdSlot />
    </>,
  )
  expect(Array.from(container.querySelectorAll('template'), (node) => node.dataset.adSlot)).toEqual(
    ['5228274233', '9915971627'],
  )
  expect(container.querySelector('ins, iframe')).toBeNull()
  expect(document.head.querySelector('script[src*="googlesyndication"]')).toBeNull()
})
