import { Link, useParams } from 'react-router'
import { projects } from '../content.js'
import { typeLabel } from '../links.js'
import Chart from '../components/Chart.jsx'
import Cover from '../components/Cover.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import NotFound from './NotFound.jsx'

function Row({ title, children }) {
  return (
    <section className="reveal page-grid gap-y-5">
      <h2 className="h-section col-span-full lg:col-span-4">{title}</h2>
      <div className="col-span-full lg:col-span-8">{children}</div>
    </section>
  )
}

function Lines({ items }) {
  return (
    <ul className="border-b border-line">
      {items.map((item) => <li key={item} className="border-t border-line py-4 text-lg leading-relaxed">{item}</li>)}
    </ul>
  )
}

export default function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />
  const project = projects[index]
  const { work = [], results = [], site = [], chart } = project
  const next = projects[(index + 1) % projects.length]
  const domain = new URL(project.url).hostname.replace(/^www\./, '')

  return (
    <article>
      <div className="border-b border-line bg-surface">
        <div className="wrap pt-10 pb-14 lg:pb-20">
          <Link to="/portfolio/" className="text-link">All projects</Link>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">{project.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{project.summary}</p>
          <div className="mt-7"><a href={project.url} target="_blank" rel="noopener" className="button button-main">Visit {domain}</a></div>
          {project.image && <div className="mt-10 aspect-[8/5] overflow-hidden rounded-xl border border-line"><Cover project={project} /></div>}
          <dl className="page-grid mt-8 gap-y-5">
            <div className="col-span-full sm:col-span-4"><dt className="text-muted">My work</dt><dd className="mt-0.5 text-lg font-semibold">{typeLabel(project)}</dd></div>
            {project.business && <div className="col-span-full sm:col-span-4 lg:col-span-8"><dt className="text-muted">Business</dt><dd className="mt-0.5 text-lg font-semibold">{project.business}</dd></div>}
          </dl>
        </div>
      </div>

      {(work.length > 0 || results.length > 0 || site.length > 0 || project.searchTitle) && (
        <div className="wrap space-y-16 py-16 lg:space-y-20 lg:py-24">
          {work.length > 0 && <Row title="What I did"><Lines items={work} /></Row>}
          {(results.length > 0 || chart) && (
            <Row title="Results">
              <dl className="grid gap-4 sm:grid-cols-3">
                {results.map(([value, label]) => (
                  <div key={label} className="card flex flex-col-reverse justify-end p-5"><dt className="mt-1 text-muted">{label}</dt><dd className="text-4xl font-bold tracking-tight">{value}</dd></div>
                ))}
              </dl>
              {chart && <div className="card mt-6 p-5 sm:p-7"><Chart key={slug} {...chart} /></div>}
            </Row>
          )}
          {site.length > 0 && <Row title="On the site"><Lines items={site} /></Row>}
          {project.searchTitle && (
            <Row title="In search">
              <div className="rounded-xl border border-line bg-white p-5 font-[Arial,sans-serif] text-[#202124] sm:p-7">
                <p className="text-sm">{domain}</p>
                <p className="mt-1 text-xl leading-snug text-[#1a0dab]">{project.searchTitle}</p>
                <p className="mt-1.5 max-w-[600px] text-sm leading-normal text-[#474747]">{project.searchText}</p>
              </div>
              <p className="mt-3 text-muted">Home page title and description, as published on the live site.</p>
            </Row>
          )}
        </div>
      )}

      <aside className="border-t border-line">
        <div className="wrap page-grid gap-y-8 py-16 lg:py-24">
          <h2 className="h-section col-span-full lg:col-span-4">Next project</h2>
          <div className="col-span-full lg:col-span-6"><ProjectCard project={next} /></div>
        </div>
      </aside>
    </article>
  )
}
