// Everything you are likely to edit lives in this file.

export const site = {
  name: 'Babar Ali',
  role: 'Website Developer, SEO and Social Media Marketing Expert',
  // Your live address with no trailing slash, e.g. 'https://babarali.com'.
  // Once set, the build adds canonical tags, the share image and the sitemap.
  url: '',
}

export const contact = {
  phone: '+92 307 4343126', // used by the Call now and WhatsApp buttons; keep the country code
  whatsappMessage: 'Hi Babar, I saw your portfolio and would like to talk.',
  email: 'babarali4343126@gmail.com',
  location: '', // e.g. 'Lahore, Pakistan'
  // Empty links stay hidden.
  socials: [
    { label: 'LinkedIn', href: '' },
    { label: 'Instagram', href: '' },
    { label: 'Facebook', href: '' },
  ],
}

// Your photo, in /public. Shown in a circle, so use a square picture (500 x 500 or larger is best).
// It appears on the home page and the About page.
export const photo = '/babar.png'

// PROJECTS. The first three appear on the home page.
// Needed: slug, name, business, types, summary, site, url.
// Optional: image (1440 x 900, in /public/projects), searchTitle and searchText (the
// live page title and description), and these once you have them to share:
//   work: ['What you did', ...]
//   results: [['+40%', 'organic clicks'], ...]
//   chart: { label: 'Organic clicks per month', values: [100, 120, 150] }
export const projects = [
  {
    slug: 'techno-control',
    name: 'Techno Control Corporation',
    business: 'Industrial automation and electrical engineering, Pakistan and Italy',
    types: ['Website', 'SEO'],
    image: '/projects/techno-control.jpg',
    url: 'https://www.technocontrolcorp.com',
    summary: 'Website and SEO for an engineering firm that supplies and supports industrial automation equipment.',
    site: ['Service pages for automation, protection and electrical work', 'Product catalogue with quote requests', 'Blog with technical articles'],
    searchTitle: 'Techno Control Corporation | Industrial Automation & Power Solutions',
    searchText: 'Leading industrial automation and electrical engineering firm in Pakistan and Italy. Authorized supplier of ABB, Siemens and Eaton — VFDs, power supplies, motor protection and field instrumentation.',
  },
  {
    slug: 'probizzmd',
    name: 'ProBizzMD',
    business: 'Medical billing and revenue cycle management, USA',
    types: ['Website', 'SEO'],
    image: '/projects/probizzmd.jpg',
    url: 'https://www.probizzmd.com',
    summary: 'Website and SEO for a company that handles medical billing and credentialing for US healthcare providers.',
    site: ['Separate pages for billing, credentialing, denials and other services', 'Pages for medical specialities', 'Free audit and quote requests', 'Blog'],
    searchTitle: 'HOME | Probizzmd',
    searchText: 'ProBizzMD provides medical billing, credentialing, coding, provider enrollment, and revenue cycle management services for US healthcare providers to maximize revenue and reduce claim denials.',
  },
  {
    slug: 'amica-connect',
    name: 'Amica Connect',
    business: 'Care jobs and care staff recruitment, UK',
    types: ['SEO'],
    image: '/projects/amica-connect.jpg',
    url: 'https://amicaconnect.com/',
    summary: 'SEO for a platform where care workers apply directly and care providers hire without agency fees.',
    site: ['Job search for care workers', 'Pages for care homes and home care providers', 'Plans and pricing'],
    searchTitle: 'Amica Connect | Care Jobs & Direct Care Staff Recruitment UK',
    searchText: 'Care workers find jobs and apply directly. Care homes and home care providers hire verified staff with no agency or placement fees.',
  },
  {
    slug: 'hmpd',
    name: 'House Masters Property Developers',
    business: 'Property development and real estate, Lahore',
    types: ['Website', 'SEO'],
    image: '/projects/hmpd.jpg',
    url: 'https://thehmpd.com',
    summary: 'Website and SEO for a Lahore property developer and estate agency working in DHA, Bahria Town and Lake City.',
    site: ['Property listings, with a form to add a property', 'Calculator for buyers', 'Podcast, videos and blog', 'Built on WordPress'],
    searchTitle: 'HMPD – Property Developers & Real Estate Agency in Lahore',
    searchText: 'Buy sell, rent & build property in Lahore with HMPD Verified plots & houses in DHA, Bahria Town & Lake City Free consultation call now. Real Estate agency in Lahore',
  },
  {
    slug: 'ss4w',
    name: 'SS4W',
    business: '', // add one line about the business
    types: ['Website', 'SEO'],
    url: 'https://ss4w.com',
    summary: 'Website and SEO for ss4w.com.',
    site: [],
  },
  {
    slug: 'amica-digital-services',
    name: 'Amica Digital Services',
    business: 'AI automation and digital growth agency, Manchester',
    types: ['SEO'],
    image: '/projects/amica-digital.jpg',
    url: 'https://amicadigitalservices.com/',
    summary: 'SEO for a Manchester agency offering AI automation, websites and CRM to UK businesses.',
    site: ['Pages for each service and industry', 'Pricing and website offers', 'Blog and frequently asked questions'],
    searchTitle: 'AI Automation and Digital Growth Agency Manchester | Amica',
    searchText: 'Manchester AI automation agency: websites, SEO, CRM, AI chatbots and AI receptionists that win UK businesses more enquiries. Websites from £199.',
  },
  {
    slug: 'gezora',
    name: 'Gezora.ai',
    business: 'AI agents for business operations',
    types: ['SEO'],
    image: '/projects/gezora.jpg',
    url: 'https://www.gezora.ai',
    summary: 'SEO for an AI automation agency that deploys agents for procurement, hiring and customer support.',
    site: ['Product pages for HR, procurement and chatbots', 'Service pages from AI strategy to integration', 'Blog'],
    searchTitle: 'AI automation agency for business operations | Gezora.ai',
    searchText: 'Gezora is an AI automation agency that deploys AI agents to remove manual operations work, cut cost, and turn days into minutes. Live in two to four weeks.',
  },
]

export const skills = [
  {
    title: 'Websites',
    text: 'I build fast, clear sites that work on every phone and are easy to update.',
    items: ['Business websites', 'Online stores', 'Landing pages', 'Responsive design', 'Speed improvements', 'Website care'],
  },
  {
    title: 'SEO',
    text: 'I start with what people type and work back to the page they should land on.',
    items: ['Technical audits', 'Keyword research', 'On-page optimisation', 'Local SEO', 'Link building', 'Content strategy'],
  },
  {
    title: 'Social media',
    text: 'I plan posts around what customers ask, then put budget behind the ones that work.',
    items: ['Content calendars', 'Page management', 'Paid campaigns', 'Short-video ideas', 'Community replies', 'Monthly reporting'],
  },
]

// Up to four true numbers, e.g. ['5+', 'Years of experience']. Hidden while empty.
export const stats = []

export const tools = [
  ['SEO', ['Semrush', 'Ahrefs', 'Moz', 'Ubersuggest', 'AnswerThePublic', 'Google Search Console', 'Google Analytics 4', 'PageSpeed Insights']],
  ['Websites', ['WordPress', 'Wix', 'HTML, CSS and JavaScript']],
  ['Social media', ['Meta Business Suite', 'Meta Ads Manager', 'Canva']],
]

export const about = [
  'I’m Babar Ali, a website developer and an SEO and social media marketing expert. I like owning the whole path: the post someone sees, the name they search and the site they land on.',
  'When three people handle those three things, details get lost between them. I plan them together, so the site is built to be found and the posts lead somewhere worth visiting.',
]

export const principles = [
  ['Start with the customer', 'Before any keyword tool, I want to know who buys and what worries them first.'],
  ['Fix before adding', 'New content on a broken site is wasted work, so the basics come first.'],
  ['Measure what matters', 'Calls, orders and bookings come before likes and impressions.'],
]

// Your career history. The section appears on the About page once you add one:
// { period: '2023 to now', role: 'SEO Specialist', place: 'Company name', text: 'What you did there.' }
export const experience = []
