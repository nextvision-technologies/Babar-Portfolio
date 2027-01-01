import { contact } from './content.js'

const digits = contact.phone.replace(/\D/g, '')
export const callLink = `tel:+${digits}`
export const whatsappLink = (message = contact.whatsappMessage) =>
  `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
export const socials = contact.socials.filter((s) => s.href)

// Trailing slashes match the folders the build creates, so hosts don't redirect.
export const nav = [
  ['Portfolio', '/portfolio/'],
  ['About', '/about/'],
  ['Snippet checker', '/snippet-checker/'],
  ['Contact', '/contact/'],
]
export const typeLabel = (project) => project.types.join(' and ')
export const projectPath = (project) => `/portfolio/${project.slug}/`
