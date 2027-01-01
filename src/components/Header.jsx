import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { site } from '../content.js'
import { callLink, nav } from '../links.js'
import { PhoneIcon } from './Icons.jsx'
import { Mark } from './Shapes.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'

const pages = [['Home', '/'], ...nav]

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-3 text-2xl font-bold tracking-tight">
      <Mark className="size-8 transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none" />
      {site.name}
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const MenuIcon = open ? X : Menu

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 lg:flex">
          {pages.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === '/'} className="relative py-2 font-medium text-muted after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100">
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <a href={callLink} className="button button-main hidden lg:inline-flex"><PhoneIcon className="size-4" /> Call now</a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="-mr-2.5 grid size-11 place-items-center rounded-lg lg:hidden"
          >
            <MenuIcon aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-page shadow-2xl lg:hidden">
        <ul className="wrap py-4">
          {pages.map(([label, to]) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className="block rounded-lg px-4 py-3.5 font-medium text-muted aria-[current=page]:bg-raised aria-[current=page]:text-ink">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
