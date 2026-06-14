import { cleanup, render, waitFor } from '@testing-library/react'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { PageThumbnail } from './PageThumbnail'

describe('PageThumbnail', () => {
  afterEach(() => cleanup())

  it('renders with the PDF source rotation plus the UI rotation delta', async () => {
    const renderPage = vi.fn(() => ({ promise: Promise.resolve(), cancel: vi.fn() }))
    const page = {
      rotate: 90,
      getViewport: vi.fn(({ scale, rotation }: { scale: number; rotation?: number }) => {
        const rotated = rotation === 90 || rotation === 270
        return {
          width: (rotated ? 300 : 200) * scale,
          height: (rotated ? 200 : 300) * scale,
        }
      }),
      render: renderPage,
    }
    const pdf = {
      getPage: vi.fn().mockResolvedValue(page),
    } as unknown as PDFDocumentProxy

    const { container } = render(
      <PageThumbnail
        pdf={pdf}
        pageIndex={0}
        rotation={0}
        flipped={false}
        cardWidth={320}
        cardHeight={320}
      />,
    )

    await waitFor(() => expect(renderPage).toHaveBeenCalled())

    expect(page.getViewport).toHaveBeenCalledWith(expect.objectContaining({ rotation: 90 }))
    const canvas = container.querySelector('canvas')
    expect(Number.parseInt(canvas?.style.width ?? '0', 10)).toBeGreaterThan(
      Number.parseInt(canvas?.style.height ?? '0', 10),
    )
  })
})
