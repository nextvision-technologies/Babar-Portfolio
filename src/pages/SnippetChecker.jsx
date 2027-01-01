import { useEffect, useState } from 'react'
import PageTitle from '../components/PageTitle.jsx'

// Google cuts snippets by width, not characters, and doesn't publish the limits.
// These are the commonly used desktop estimates.
const TITLE = { font: '20px Arial', max: 580, min: 285 }
const DESCRIPTION = { font: '14px Arial', max: 920, min: 430 }

let context
function widthOf(text, font) {
  context ??= document.createElement('canvas').getContext('2d')
  context.font = font
  return context.measureText(text).width
}

function useWidth(text, font) {
  const [width, setWidth] = useState(0)
  useEffect(() => setWidth(widthOf(text, font)), [text, font])
  return width
}

function verdict(width, { min, max }) {
  if (width === 0) return ['Empty: Google will choose its own text', 'bg-warn']
  if (width > max) return ['Too long: the end will probably be cut off', 'bg-warn']
  if (width < min) return ['Fits, with room to say more', 'bg-accent']
  return ['Good length', 'bg-accent']
}

function Meter({ id, width, limit }) {
  const [message, colour] = verdict(width, limit)
  return (
    <div id={id} className="mt-2">
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className={`h-full rounded-full ${colour}`} style={{ width: `${Math.min(100, (width / limit.max) * 100)}%` }} />
      </div>
      <p className="mt-1.5 text-sm text-muted">{message}</p>
    </div>
  )
}

export default function SnippetChecker() {
  const [title, setTitle] = useState('Fresh Sourdough Bread Delivered Daily | Corner Bakery')
  const [description, setDescription] = useState(
    'Order by 8pm and get warm sourdough at your door the next morning. Baked in small batches, with no preservatives.',
  )
  const [address, setAddress] = useState('cornerbakery.com')
  const titleWidth = useWidth(title, TITLE.font)
  const descriptionWidth = useWidth(description, DESCRIPTION.font)
  const domain = address.replace(/^https?:\/\//, '').split('/')[0] || 'yoursite.com'

  return (
    <>
      <PageTitle title="Google snippet checker">
        Type your page title and description to see how they may look in search and in a shared post. Nothing you type
        leaves your browser.
      </PageTitle>
      <section className="wrap py-14 lg:py-20">
      <div className="page-grid gap-y-12">
        <div className="col-span-full space-y-6 lg:col-span-4">
          <div>
            <label htmlFor="s-title" className="mb-2 block font-semibold">Page title</label>
            <input id="s-title" className="field" value={title} onChange={(e) => setTitle(e.target.value)} aria-describedby="s-title-note" />
            <Meter id="s-title-note" width={titleWidth} limit={TITLE} />
          </div>
          <div>
            <label htmlFor="s-desc" className="mb-2 block font-semibold">Description</label>
            <textarea id="s-desc" rows="4" className="field" value={description} onChange={(e) => setDescription(e.target.value)} aria-describedby="s-desc-note" />
            <Meter id="s-desc-note" width={descriptionWidth} limit={DESCRIPTION} />
          </div>
          <div>
            <label htmlFor="s-url" className="mb-2 block font-semibold">Website address</label>
            <input id="s-url" className="field" inputMode="url" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
        </div>

        <div className="col-span-full space-y-8 lg:col-span-8">
          <div>
            <h2 className="mb-3 text-xl font-semibold">In search</h2>
            <div className="card p-4 sm:p-6">
              <div className="rounded-lg bg-white p-5 font-[Arial,sans-serif] text-[#202124]">
                <p className="truncate text-sm">{domain}</p>
                <p className="mt-1 max-w-[580px] truncate text-xl text-[#1a0dab]">{title || 'Your page title'}</p>
                <p className="mt-1 line-clamp-2 max-w-[580px] text-sm leading-normal break-words text-[#474747]">
                  {description || 'Google will pick some text from your page.'}
                </p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold">In a shared post</h2>
            <div className="card p-4 sm:p-6">
              <div className="max-w-md overflow-hidden rounded-lg bg-white text-[#0f172a]">
                <div className="grid aspect-[2.4/1] place-items-center bg-brand px-4 text-center font-medium text-white">
                  Your share image, 1200 × 630
                </div>
                <div className="p-4">
                  <p className="truncate text-sm text-[#52607a]">{domain}</p>
                  <p className="mt-0.5 line-clamp-2 leading-snug font-semibold break-words">{title || 'Your page title'}</p>
                  <p className="mt-1 truncate text-sm text-[#52607a]">{description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-10 max-w-2xl text-sm text-muted">
        Limits are desktop estimates. Google can also rewrite titles and descriptions when it thinks other text fits
        the search better.
      </p>
    </section>
    </>
  )
}
