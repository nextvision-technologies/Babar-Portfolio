// The project's picture, or its name on navy until there is one.
export default function Cover({ project, className = '' }) {
  if (!project.image) {
    return <div aria-hidden="true" className={`grid h-full w-full place-items-center bg-deep text-5xl font-bold tracking-tight text-white ${className}`}>{project.name}</div>
  }
  return <img src={project.image} alt={`${project.name} home page`} width="1440" height="900" loading="lazy" className={`h-full w-full object-cover object-top ${className}`} />
}
