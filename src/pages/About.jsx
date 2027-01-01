import { Link } from 'react-router'
import { about, experience, photo, principles, site, tools } from '../content.js'
import SkillPanels from '../components/SkillPanels.jsx'
import PageTitle from '../components/PageTitle.jsx'

function Row({ title, children }) {
  return (
    <section className="reveal page-grid gap-y-6 border-t border-line pt-10 lg:pt-14">
      <h2 className="h-section col-span-full lg:col-span-4">{title}</h2>
      <div className="col-span-full lg:col-span-8">{children}</div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageTitle title="I build the site, then bring people to it" />
      <div className="wrap space-y-16 py-16 lg:space-y-20 lg:py-24">
        <div className="page-grid gap-y-10">
          {photo && <img src={photo} alt={site.name} width="236" height="236" className="col-span-full size-44 rounded-full object-cover ring-8 ring-tint lg:col-span-3 lg:size-56" />}
          <div className={`col-span-full ${photo ? 'lg:col-span-8 lg:col-start-5' : 'lg:col-span-9'}`}>
            <p className="text-2xl leading-snug font-medium sm:text-3xl sm:leading-snug">{about[0]}</p>
            {about.slice(1).map((t) => <p key={t} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t}</p>)}
          </div>
        </div>

        {experience.length > 0 && (
          <Row title="Experience">
            <ol className="space-y-8">
              {experience.map((e) => (
                <li key={e.period + e.place} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <span className="text-muted">{e.period}</span>
                  <div><h3 className="text-xl font-semibold">{e.role}, {e.place}</h3><p className="mt-1 leading-relaxed text-muted">{e.text}</p></div>
                </li>
              ))}
            </ol>
          </Row>
        )}

        <section className="border-t border-line pt-10 lg:pt-14">
          <h2 className="h-section mb-8">Skills</h2>
          <SkillPanels />
        </section>

        <Row title="Tools I use">
          <div className="space-y-10">
            {tools.map(([group, names]) => (
              <div key={group}>
                <h3 className="mb-4 text-xl font-bold">{group}</h3>
                <ul className="grid gap-x-6 text-lg sm:grid-cols-2">{names.map((t) => <li key={t} className="border-t border-line py-3">{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Row>

        <Row title="How I work">
          <dl className="space-y-7">
            {principles.map(([name, text]) => (
              <div key={name} ><dt className="text-2xl font-bold">{name}</dt><dd className="mt-1 text-lg leading-relaxed text-muted">{text}</dd></div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/portfolio/" className="button button-main">See my work</Link>
            <Link to="/contact/" className="button button-line">Contact me</Link>
          </div>
        </Row>
      </div>
    </>
  )
}
