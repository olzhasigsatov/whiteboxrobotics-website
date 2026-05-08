import Link from 'next/link'

interface ProjectCardProps {
  client: string
  title: string
  description: string
  href: string
  linkText?: string
  outcomes?: string[]
}

export function ProjectCard({
  client,
  title,
  description,
  href,
  linkText = 'Подробнее →',
  outcomes,
}: ProjectCardProps) {
  return (
    <div className="border border-neutral-200 p-8 flex flex-col gap-4 hover:border-neutral-400 transition-colors duration-150">
      <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">{client}</p>
      <h3 className="text-2xl font-semibold text-[#0A0A0A]">{title}</h3>
      <p className="text-[17px] leading-relaxed text-neutral-600">{description}</p>
      {outcomes && outcomes.length > 0 && (
        <ul className="flex flex-col gap-2 mt-1">
          {outcomes.map((outcome, i) => (
            <li key={i} className="flex items-start gap-2 text-[15px] text-neutral-600">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
              {outcome}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-2">
        <Link
          href={href}
          className="text-[15px] font-medium text-[#0A0A0A] hover:text-accent transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {linkText}
        </Link>
      </div>
    </div>
  )
}
