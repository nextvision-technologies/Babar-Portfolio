import { Link } from 'react-router'
import { contact, site } from '../content.js'
import { callLink, nav, socials, whatsappLink } from '../links.js'
import { Logo } from './Header.jsx'

const link = 'inline-block py-1.5 text-muted underline-offset-4 hover:text-ink hover:underline'

export default function Footer() {
  return (
    <footer className="border-t border-line pb-20 lg:pb-0">
      <div className="wrap page-grid gap-y-10 py-14">
        <div className="col-span-full lg:col-span-6">
          <Logo />
          <p className="mt-4 text-muted">{site.role}</p>
          {contact.location && <p className="text-muted">{contact.location}</p>}
        </div>
        <nav aria-label="Footer" className="col-span-2 sm:col-span-4 lg:col-span-3">
          <ul>{nav.map(([label, to]) => <li key={to}><Link to={to} className={link}>{label}</Link></li>)}</ul>
        </nav>
        <ul className="col-span-2 sm:col-span-4 lg:col-span-3">
          <li><a href={callLink} className={link}>Call now</a></li>
          <li><a href={whatsappLink()} target="_blank" rel="noopener" className={link}>WhatsApp</a></li>
          <li><a href={`mailto:${contact.email}`} className={link}>Email</a></li>
          {socials.map((s) => <li key={s.label}><a href={s.href} className={link}>{s.label}</a></li>)}
        </ul>
      </div>
    </footer>
  )
}
