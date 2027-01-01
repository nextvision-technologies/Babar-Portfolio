import { useState } from 'react'

function niceMax(value) {
  const unit = 10 ** Math.floor(Math.log10(value))
  return [1, 1.5, 2, 3, 4, 5, 8, 10].map((n) => n * unit).find((n) => n >= value)
}
const format = (n) => n.toLocaleString('en-US')

const color = 'var(--accent)'

export default function Chart({ label, values }) {
  const [active, setActive] = useState(null)
  const max = niceMax(Math.max(...values))
  const last = values.length - 1
  const x = (i) => (i / last) * 100
  const y = (v) => 100 - (v / max) * 100
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' ')
  const shown = active ?? last

  function track(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - box.left) / box.width
    setActive(Math.max(0, Math.min(last, Math.round(ratio * last))))
  }

  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-xl font-semibold">{label}</span>
      </figcaption>

      <div className="mt-10 pr-3 pl-14" aria-hidden="true">
        <div className="relative h-60 touch-pan-y sm:h-72" onPointerMove={track} onPointerDown={track} onPointerLeave={() => setActive(null)}>
          {[0, max / 2, max].map((tick) => (
            <div key={tick} className="absolute inset-x-0 border-t border-line" style={{ top: `${y(tick)}%` }}>
              <span className="absolute right-full -translate-y-1/2 pr-3 text-sm text-muted tabular-nums">{format(tick)}</span>
            </div>
          ))}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="draw absolute inset-0 h-full w-full overflow-visible">
            <polygon points={`0,100 ${points} 100,100`} fill={color} opacity=".14" />
            <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {active !== null && <div className="absolute inset-y-0 w-px bg-muted" style={{ left: `${x(active)}%` }} />}
          <div className="absolute size-3 -translate-1/2 rounded-full ring-2 ring-surface" style={{ left: `${x(shown)}%`, top: `${y(values[shown])}%`, background: color }} />
          <div
            className="pointer-events-none absolute -mt-3 -translate-y-full rounded-md bg-ink px-2.5 py-1 text-sm whitespace-nowrap text-page"
            style={{ left: `${x(shown)}%`, top: `${y(values[shown])}%`, transform: `translate(-${x(shown)}%, 0)` }}
          >
            Month {shown + 1}: <strong>{format(values[shown])}</strong>
          </div>
        </div>
        <div className="mt-3 flex justify-between text-sm text-muted">
          <span>Month 1</span>
          <span>Month {values.length}</span>
        </div>
      </div>

      <details className="mt-5">
        <summary className="cursor-pointer font-medium text-accent">Show as a table</summary>
        <table className="mt-3 w-full max-w-sm text-left tabular-nums">
          <thead><tr className="border-b border-line"><th className="py-2 font-semibold">Month</th><th className="py-2 text-right font-semibold">{label}</th></tr></thead>
          <tbody>{values.map((v, i) => <tr key={i} className="border-b border-line"><td className="py-1.5">{i + 1}</td><td className="py-1.5 text-right">{format(v)}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  )
}
