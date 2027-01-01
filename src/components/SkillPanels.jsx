import { skills } from '../content.js'

export default function SkillPanels() {
  return (
    <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
      {skills.map((skill) => (
        <li key={skill.title} className="reveal">
          <div className="h-full rounded-2xl border border-line bg-page p-7 transition duration-300 hover:-translate-y-1 hover:border-accent motion-reduce:transform-none sm:p-8">
            <h3 className="text-2xl font-bold tracking-tight">{skill.title}</h3>
            <p className="mt-3 min-h-[4.5em] leading-relaxed text-muted">{skill.text}</p>
            <ul className="mt-5 font-medium sm:columns-2 sm:gap-6 lg:columns-1">
              {skill.items.map((item) => <li key={item} className="break-inside-avoid border-t border-line py-2.5">{item}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  )
}
