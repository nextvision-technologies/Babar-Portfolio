// Title and description for every page, used by the browser and by the build.
import { projects, site } from './content.js'
import { projectPath, typeLabel } from './links.js'

const pages = {
  '/': {
    title: `${site.name} | Web Developer, SEO and Social Media Expert`,
    description: 'The portfolio of Babar Ali, a website developer, SEO and social media marketing expert who builds websites people find and follow.',
  },
  '/portfolio/': {
    title: `Portfolio | ${site.name}`,
    description: 'Website and SEO projects by Babar Ali for businesses in Pakistan, the UK and the USA.',
  },
  '/about/': {
    title: `About | ${site.name}`,
    description: 'How Babar Ali works across websites, SEO and social media, with skills, tools and working principles.',
  },
  '/snippet-checker/': {
    title: `Free Google Snippet Checker | ${site.name}`,
    description: 'Preview how your page title and description may look on Google and in a shared post, and see if they are too long.',
  },
  '/contact/': {
    title: `Contact | ${site.name}`,
    description: 'Call, WhatsApp or email Babar Ali about websites, SEO and social media marketing.',
  },
}
for (const p of projects) {
  pages[projectPath(p)] = { title: `${p.name}: ${typeLabel(p)} | ${site.name}`, description: p.summary }
}

export const paths = Object.keys(pages)
export const getMeta = (path) =>
  pages[path.endsWith('/') ? path : `${path}/`] ?? { title: `Page not found | ${site.name}`, description: '', noindex: true }
