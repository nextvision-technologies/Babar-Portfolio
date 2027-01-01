import { Link } from 'react-router'
import { projectPath, typeLabel } from '../links.js'
import Cover from './Cover.jsx'

// wide: picture and text side by side on large screens; flip puts the picture on the right.
export default function ProjectCard({ project, as: Heading = 'h3', wide, flip }) {
  return (
    <article className={`group relative ${wide ? 'page-grid items-center gap-y-6' : ''}`}>
      <div className={`aspect-[8/5] overflow-hidden rounded-xl border border-line ${wide ? `col-span-full lg:col-span-7 ${flip ? 'lg:order-2' : ''}` : ''}`}>
        <Cover project={project} className="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none" />
      </div>
      <div className={wide ? `col-span-full lg:col-span-5 ${flip ? 'lg:pr-6' : 'lg:pl-6'}` : 'mt-5'}>
        <p className="font-semibold text-accent">{typeLabel(project)}</p>
        <Heading className={`mt-1.5 leading-tight font-bold tracking-tight ${wide ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
          {/* The link covers the whole card. */}
          <Link to={projectPath(project)} className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0">{project.name}</Link>
        </Heading>
        <p className={`mt-3 leading-relaxed text-muted ${wide ? 'text-lg' : ''}`}>{project.business || project.summary}</p>
      </div>
    </article>
  )
}
