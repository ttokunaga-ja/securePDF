import { readFileSync } from 'node:fs'

import { expect, it } from 'vitest'

import { publicPages } from './seo'

it('publishes each real document and the editor under its own canonical URL', () => {
  const pages = publicPages(readFileSync(import.meta.dirname + '/index.html', 'utf8'))
  expect(Object.keys(pages)).toHaveLength(4)
  for (const [route, html] of Object.entries(pages)) {
    const doc = new DOMParser().parseFromString(html, 'text/html')
    const url = 'https://securepdf.takumi-tokunaga.com' + route
    expect(doc.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe(url)
    expect(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(url)
    expect(
      JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!).url,
    ).toBe(url)
    expect(doc.querySelector('main h1')?.textContent).toBeTruthy()
    expect(doc.querySelector('main p')?.textContent).toBeTruthy()
  }
})
