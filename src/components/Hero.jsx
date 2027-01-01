import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Heart, Search } from 'lucide-react'
import { photo, site } from '../content.js'
import { whatsappLink } from '../links.js'
import { WhatsAppIcon } from './Icons.jsx'

const stages = [
  ['Build', 'A site that looks right and loads fast'],
  ['Find', 'Google shows it to people who need it'],
  ['Follow', 'Social keeps them coming back'],
]
const SECONDS_PER_STAGE = 4.2
const after = (seconds) => ({ animationDelay: `${seconds}s` })

function BuildScene() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="pop flex items-center justify-between rounded-xl bg-deep px-4 py-3" style={after(0.1)}>
        <span className="h-3 w-16 rounded-full bg-white" />
        <span className="flex gap-2"><i className="h-2 w-8 rounded-full bg-white/50" /><i className="h-2 w-8 rounded-full bg-white/50" /><i className="h-2 w-8 rounded-full bg-white/50" /></span>
      </div>
      <div className="grid grow grid-cols-2 gap-3">
        <div className="flex flex-col justify-center gap-3 rounded-xl bg-white p-4">
          <span className="pop h-4 w-full rounded-full bg-deep" style={after(0.4)} />
          <span className="pop h-4 w-3/4 rounded-full bg-deep" style={after(0.55)} />
          <span className="pop h-2.5 w-5/6 rounded-full bg-deep/25" style={after(0.7)} />
          <span className="pop mt-1 h-7 w-20 rounded-full bg-brand" style={after(0.9)} />
        </div>
        <div className="pop overflow-hidden rounded-xl bg-brand" style={after(1.1)}>
          <svg viewBox="0 0 200 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full"><circle cx="145" cy="55" r="24" fill="#fff" /><path d="m0 180 70-90 50 60 30-34 50 64z" fill="#0b1b33" /></svg>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[1.4, 1.55, 1.7].map((t) => (
          <div key={t} className="pop space-y-2 rounded-xl bg-white p-3" style={after(t)}>
            <span className="block size-6 rounded-md bg-sky" /><span className="block h-2 rounded-full bg-deep/60" /><span className="block h-2 w-2/3 rounded-full bg-deep/25" />
          </div>
        ))}
      </div>
    </div>
  )
}

function FindScene() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="pop flex items-center gap-3 rounded-full bg-white px-5 py-3.5 font-medium"><Search className="size-5" /> what your customer needs</div>
      <div className="grid grow grid-rows-4 overflow-hidden rounded-xl bg-white">
        <div className="climb relative z-10 flex flex-col justify-center rounded-xl bg-deep px-4 text-white">
          <span className="text-sm text-white/75">yourbusiness.com</span><span className="font-display text-lg font-bold">Your business</span>
        </div>
        {['w-3/5', 'w-1/2', 'w-2/3'].map((w) => (
          <div key={w} className="drop flex flex-col justify-center gap-2 px-4"><span className="h-2 w-20 rounded-full bg-deep/25" /><span className={`h-3 rounded-full bg-deep/25 ${w}`} /></div>
        ))}
      </div>
    </div>
  )
}

function FollowScene() {
  return (
    <div className="relative flex h-full flex-col rounded-xl bg-white p-4">
      <div className="pop flex items-center gap-3"><span className="size-9 rounded-full bg-deep" /><span className="font-semibold">Your business</span></div>
      <div className="pop mt-3 grow overflow-hidden rounded-lg bg-sky" style={after(0.2)}>
        <svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice" className="h-full w-full"><circle cx="110" cy="85" r="52" fill="#1f57d6" /><rect x="180" y="38" width="94" height="94" rx="14" fill="#0b1b33" /><path d="m322 48 34 84h-68z" fill="#fff" /></svg>
      </div>
      <p className="pop mt-3 w-fit rounded-2xl rounded-bl-none bg-tint px-4 py-2" style={after(0.8)}>Love this. Do you deliver?</p>
      <p className="pop mt-2 w-fit self-end rounded-2xl rounded-br-none bg-deep px-4 py-2 text-white" style={after(1.4)}>We do! Message us.</p>
      {[[12, 0.9], [26, 1.3], [18, 1.8], [32, 2.2]].map(([right, t]) => (
        <Heart key={t} className="floating-heart absolute bottom-24 size-8 fill-[#1f57d6] stroke-white" style={{ right: `${right}%`, ...after(t) }} />
      ))}
    </div>
  )
}

const scenes = [BuildScene, FindScene, FollowScene]

export default function Hero() {
  const [stage, setStage] = useState(0)
  const [turns, setTurns] = useState(0)
  // Plays through twice, then rests. Choosing a stage stops it too.
  const playing = turns < 5

  useEffect(() => {
    if (!playing || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => {
      setStage((stage + 1) % 3)
      setTurns(turns + 1)
    }, SECONDS_PER_STAGE * 1000)
    return () => clearTimeout(timer)
  }, [stage, turns, playing])

  const Scene = scenes[stage]
  const word = (index, text) => (
    <span className={`-mx-[.08em] inline-block rounded-[.16em] px-[.08em] leading-[1.02] transition-colors duration-500 ${stage === index ? 'bg-brand text-white' : ''}`}>{text}</span>
  )

  return (
    <section className="overflow-hidden">
      <div className="wrap page-grid items-center gap-y-12 py-12 lg:min-h-[calc(100svh-4.5rem)] lg:py-16">
        <div className="col-span-full lg:col-span-7">
          {photo && <img src={photo} alt={site.name} width="236" height="236" className="mb-7 size-28 rounded-full object-cover ring-4 ring-tint lg:size-32" />}
          <h1 className="text-5xl leading-[1.12] font-bold tracking-tight sm:text-6xl xl:text-7xl">
            I’m Babar. I {word(0, 'build')} websites people {word(1, 'find')} and {word(2, 'follow')}.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Website developer, SEO and social media marketing expert. One person for the site, the search results and the
            posts that bring people in.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/portfolio/" className="button button-main text-lg">See my work</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="button button-line text-lg"><WhatsAppIcon /> Message me</a>
          </div>
        </div>

        <div className="col-span-full mx-auto w-full max-w-lg lg:col-span-5">
          <div aria-hidden="true" className="h-[25rem] rounded-2xl border border-line bg-tint p-5 text-deep sm:h-[27rem]">
            <Scene key={`${stage}-${turns}`} />
          </div>
          <div role="group" aria-label="What I do" className="mt-4 grid grid-cols-3 gap-2">
            {stages.map(([name], i) => (
              <button
                key={name}
                type="button"
                aria-pressed={stage === i}
                onClick={() => { setStage(i); setTurns(100 + turns) }}
                className={`min-h-12 cursor-pointer rounded-lg font-semibold transition-colors ${stage === i ? 'bg-brand text-white' : 'text-muted hover:bg-raised hover:text-ink'}`}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-center text-muted">{stages[stage][1]}</p>
        </div>
      </div>
    </section>
  )
}
