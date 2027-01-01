import { projects } from '../content.js'
import { typeLabel } from '../links.js'
import Invite from '../components/Invite.jsx'
import PageTitle from '../components/PageTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'

const groups = [...new Set(projects.map(typeLabel))].map((label) => [label, projects.filter((p) => typeLabel(p) === label)])

export default function Portfolio() {
  return (
    <>
      <PageTitle title="Portfolio">Websites I’ve built and sites I’ve worked on for search. Every one is live, so you can visit it.</PageTitle>
      <div className="wrap space-y-20 py-16 lg:space-y-24 lg:py-24">
        {groups.map(([label, list]) => (
          <section key={label}>
            <h2 className="h-section">{label}</h2>
            <div className="page-grid mt-8 gap-y-12">
              {list.map((p) => <div key={p.slug} className={`reveal col-span-4 ${list.length % 3 === 0 ? '' : 'lg:col-span-6'}`}><ProjectCard project={p} /></div>)}
            </div>
          </section>
        ))}
      </div>
      <Invite />
    </>
  )
}
