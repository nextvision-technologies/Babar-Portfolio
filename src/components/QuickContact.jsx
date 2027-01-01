import { useLocation } from 'react-router'
import { callLink, whatsappLink } from '../links.js'
import { PhoneIcon, WhatsAppIcon } from './Icons.jsx'

// Phones and tablets get a bar with both buttons. On desktop, Call now sits in
// the header and WhatsApp floats in the corner.
export default function QuickContact() {
  const { pathname } = useLocation()
  // The contact page already has both buttons, and these would cover its form.
  if (pathname.startsWith('/contact')) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-line bg-page p-3 lg:inset-x-auto lg:right-5 lg:bottom-5 lg:border-0 lg:bg-transparent lg:p-0">
      <a href={callLink} className="button button-main flex-1 lg:hidden"><PhoneIcon /> Call now</a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        className="button flex-1 bg-whatsapp text-deep hover:brightness-95 lg:size-14 lg:rounded-full lg:p-0 lg:shadow-lg"
      >
        <WhatsAppIcon className="size-6 lg:size-8" /> <span className="lg:sr-only">WhatsApp</span>
      </a>
    </div>
  )
}
