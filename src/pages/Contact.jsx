import { useState } from 'react'
import { contact } from '../content.js'
import { callLink, socials, whatsappLink } from '../links.js'
import { PhoneIcon, WhatsAppIcon } from '../components/Icons.jsx'
import PageTitle from '../components/PageTitle.jsx'

export default function Contact() {
  const [sentWith, setSentWith] = useState('')

  // No server needed: the message opens, ready to send, in WhatsApp or email.
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = `${data.get('message')}\n\n${data.get('name')}`
    if (event.nativeEvent.submitter?.value === 'email') {
      const subject = `Portfolio message from ${data.get('name')}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
      setSentWith('your email app')
    } else {
      window.open(whatsappLink(message), '_blank', 'noopener')
      setSentWith('WhatsApp')
    }
  }

  return (
    <>
      <PageTitle title="Let’s talk">Call, message or write. Pick whichever is easiest for you.</PageTitle>
      <div className="wrap page-grid gap-y-14 py-16 lg:py-24">
        <div className="col-span-full lg:col-span-4">
          <div className="flex flex-col gap-3 sm:max-w-xs">
            <a href={callLink} className="button button-main py-3.5"><PhoneIcon /> Call now</a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="button bg-whatsapp py-3.5 text-deep hover:brightness-95"><WhatsAppIcon /> WhatsApp</a>
          </div>
          <dl className="mt-10 space-y-5 text-lg">
            <div><dt className="text-base text-muted">Phone and WhatsApp</dt><dd><a href={callLink} className="text-link">{contact.phone}</a></dd></div>
            <div><dt className="text-base text-muted">Email</dt><dd><a href={`mailto:${contact.email}`} className="text-link break-all">{contact.email}</a></dd></div>
            {contact.location && <div><dt className="text-base text-muted">Location</dt><dd>{contact.location}</dd></div>}
          </dl>
          {socials.length > 0 && <ul className="mt-8 flex flex-wrap gap-5">{socials.map((s) => <li key={s.label}><a href={s.href} className="text-link">{s.label}</a></li>)}</ul>}
        </div>

        <form onSubmit={handleSubmit} className="col-span-full space-y-6 card p-6 sm:p-8 lg:col-span-8 lg:p-10">
          <h2 className="text-2xl font-bold tracking-tight">Write a message</h2>
          <div>
            <label htmlFor="name" className="mb-2 block font-semibold">Your name</label>
            <input id="name" name="name" required autoComplete="name" className="field" />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-semibold">Your message</label>
            <textarea id="message" name="message" required rows="6" className="field" />
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="whatsapp" className="button button-main">Send on WhatsApp</button>
            <button type="submit" value="email" className="button button-line">Send by email</button>
          </div>
          <p role="status" className="text-muted">
            {sentWith
              ? `Your message should now be open in ${sentWith}. Press send there to finish.`
              : 'Your message opens in WhatsApp or your email app, ready to send.'}
          </p>
        </form>
      </div>
    </>
  )
}
