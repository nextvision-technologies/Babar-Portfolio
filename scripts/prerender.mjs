// Writes finished HTML for every page into dist/, so search engines and link
// previews don't depend on JavaScript.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { render, getMeta, paths, site, contact, skills, projects } from '../.ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const url = site.url.replace(/\/$/, '')
const template = await readFile(new URL('index.html', dist), 'utf8')

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  knowsAbout: skills.flatMap((s) => s.items),
  sameAs: contact.socials.map((s) => s.href).filter(Boolean),
  ...(url && { url: `${url}/` }),
}

function page(path) {
  const { title, description, noindex } = getMeta(path)
  const head = [
    description && `<meta name="description" content="${esc(description)}" />`,
    noindex && '<meta name="robots" content="noindex" />',
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${esc(title)}" />`,
    description && `<meta property="og:description" content="${esc(description)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    url && !noindex && `<link rel="canonical" href="${url}${path}" />`,
    url && `<meta property="og:url" content="${url}${path}" />`,
    url && `<meta property="og:image" content="${url}/og.png" />`,
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
  return template
    .replace(/<title>.*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => render(path))
}

for (const path of paths) {
  const folder = new URL(`.${path}`, dist)
  await mkdir(folder, { recursive: true })
  await writeFile(new URL('index.html', folder), page(path))
}
await writeFile(new URL('404.html', dist), page('/404/'))

await writeFile(new URL('robots.txt', dist), `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`)
if (url) {
  const entries = paths.filter((p) => !getMeta(p).noindex).map((p) => `  <url><loc>${url}${p}</loc></url>`)
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`,
  )
}
await rm(new URL('../.ssr', import.meta.url), { recursive: true })

console.log(`Prerendered ${paths.length} pages`)
const todo = [
  /0{7}/.test(contact.phone) && 'contact.phone is still the placeholder',
  contact.email.endsWith('@example.com') && 'contact.email is still the placeholder',
  !url && 'site.url is empty, so there is no sitemap, canonical tag or share image',
  ...projects.filter((p) => !p.image || !p.business).map((p) => `${p.name} needs a picture or a line about the business`),
].filter(Boolean)
if (todo.length) console.warn(`Before publishing, in src/content.js:\n- ${todo.join('\n- ')}`)
