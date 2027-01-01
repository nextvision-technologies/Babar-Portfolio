export default function PageTitle({ title, children }) {
  return (
    <div className="border-b border-line bg-surface">
      <div className="wrap py-14 lg:py-20">
        <h1 className="max-w-4xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
        {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{children}</p>}
      </div>
    </div>
  )
}
