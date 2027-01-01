import { Link } from 'react-router'
import { projects, stats, tools } from '../content.js'
import Hero from '../components/Hero.jsx'
import Invite from '../components/Invite.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SkillPanels from '../components/SkillPanels.jsx'

export default function Home() {
  return (
    <>
      <Hero />

      {stats.length > 0 && (
        <dl className="wrap grid grid-cols-2 gap-6 border-t border-line py-12 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-muted">{label}</dt><dd className="text-5xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <section className="bg-surface">
        <div className="wrap py-20 lg:py-28">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section">Selected work</h2>
            <Link to="/portfolio/" className="text-link text-lg">All projects</Link>
          </div>
          <div className="mt-12 space-y-16 lg:space-y-20">
            {projects.slice(0, 3).map((p, i) => <div key={p.slug} className="reveal"><ProjectCard project={p} as="h3" wide flip={i % 2 === 1} /></div>)}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="h-section reveal max-w-3xl">Three jobs that work better together</h2>
        <div className="mt-12"><SkillPanels /></div>
        <p className="reveal mt-12 max-w-4xl text-lg leading-relaxed text-muted">
          <strong className="text-ink">Tools I use:</strong> {tools.flatMap(([, names]) => names).join(', ')}.
        </p>
      </section>

      <Invite />
    </>
  )
}
