export default function SectionHeading({ eyebrow, title, description, center = true }) {
  return <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-violet-300">{eyebrow}</p>}
    <h2 className="display-font text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
    {description && <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>}
  </div>
}