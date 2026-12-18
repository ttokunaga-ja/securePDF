import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { publicPages } from './seo'

export default defineConfig({
  plugins: [
    react(),
    cloudflare(),
    {
      name: 'securepdf-public-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        const entry = bundle['index.html']
        if (entry?.type !== 'asset') return
        const pages = publicPages(String(entry.source))
        for (const [route, html] of Object.entries(pages)) {
          if (route === '/') entry.source = html
          else
            this.emitFile({ type: 'asset', fileName: route.slice(1) + 'index.html', source: html })
        }
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source:
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            Object.keys(pages)
              .map(
                (route) =>
                  '<url><loc>https://securepdf.takumi-tokunaga.com' + route + '</loc></url>',
              )
              .join('\n') +
            '</urlset>',
        })
      },
    },
  ],
  build: {
    // Split the large, rarely-changing vendors into their own long-cacheable
    // chunks. The PDF engine (@securepdf/core + @cantoo/pdf-lib) is already a
    // separate chunk via the dynamic import in lib/core.ts.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'mui', test: /[\\/]node_modules[\\/](@mui|@emotion)[\\/]/ },
            { name: 'pdfjs', test: /[\\/]node_modules[\\/]pdfjs-dist[\\/]/ },
            { name: 'dnd', test: /[\\/]node_modules[\\/]@dnd-kit[\\/]/ },
          ],
        },
      },
    },
    // pdf.js's worker and the lazy engine chunk are legitimately large; raise the
    // warning bar so the build log stays useful.
    chunkSizeWarningLimit: 800,
  },
})
