import { readFileSync } from 'node:fs'

import { marked } from 'marked'

import { type InfoPageKind, infoPathForPage } from './src/lib/infoRoutes'

const summaries: Record<InfoPageKind, string> = {
  overview: 'PDFの結合・ページ整理・画像の差し込み方法と、スマートフォンでの操作手順。',
  security: 'PDFやOffice文書を扱うときのファイル送信範囲、APIキーの保存先と利用制限。',
  api: 'securePDF APIの認証方法、PDF編集とファイル変換のリクエスト例とエラー対応。',
}
export function publicPages(template: string) {
  const pages: Record<string, string> = {}
  const links: string[] = []
  function render(route: string, title: string, description: string, body: string) {
    const url = 'https://securepdf.takumi-tokunaga.com' + route
    const structured = {
      '@context': 'https://schema.org',
      '@type': route === '/' ? 'WebApplication' : 'TechArticle',
      name: title,
      url,
      description,
      inLanguage: 'ja',
    }
    return template
      .replace(/<meta\s+name="description"[^>]*>/, '')
      .replace(
        '<title>securePDF</title>',
        () => `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${route === '/' ? 'website' : 'article'}">
<meta property="og:title" content="${title}">
<meta property="og:url" content="${url}">
<meta property="og:description" content="${description}">
<script type="application/ld+json">${JSON.stringify(structured)}</script>`,
      )
      .replace(
        '<div id="root"></div>',
        () =>
          `<div id="root"><main style="overflow-wrap:anywhere;overflow-x:auto">${body}</main></div>`,
      )
  }
  for (const kind of Object.keys(summaries) as InfoPageKind[]) {
    const route = infoPathForPage(kind)
    const source = readFileSync(import.meta.dirname + '/content/ja/' + kind + '.md', 'utf8')
    const heading = source.split('\n')[0]!.slice(2)
    links.push(`<a href="${route}">${heading}</a>`)
    pages[route] = render(
      route,
      heading + ' | securePDF',
      summaries[kind],
      '<a href="/">securePDF</a>' + marked.parse(source, { async: false }),
    )
  }
  const description =
    'PDFの結合、並べ替え、回転、反転、削除、画像の追加をブラウザ内で行えます。Office文書の変換にはサーバーを利用します。'
  pages['/'] = render(
    '/',
    'securePDF | ブラウザでPDFを編集・結合',
    description,
    `<h1>securePDF</h1><p>${description}</p><nav>${links.join(' ')}</nav>`,
  )
  return pages
}
