import { Link } from 'react-router'
import { callLink } from '../links.js'
import { PhoneIcon } from './Icons.jsx'

export default function Invite() {
  return (
    <section className="bg-deep text-white">
      <div className="wrap page-grid items-center gap-y-8 py-16 lg:py-20">
        <div className="col-span-full lg:col-span-7">
          <h2 className="h-section">Have a website that needs to be found?</h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">Send me the address, or just your idea. I’ll tell you where I’d start.</p>
        </div>
        <div className="col-span-full flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link to="/contact/" className="button button-main">Contact me</Link>
          <a href={callLink} className="button border-2 border-white/40 hover:border-white"><PhoneIcon className="size-4" /> Call now</a>
        </div>
      </div>
    </section>
  )
}
