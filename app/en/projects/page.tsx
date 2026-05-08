import type { Metadata } from 'next'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { generatePageMetadata } from '@/lib/metadata'
import { ProjectCard } from '@/components/ProjectCard'
import { Button } from '@/components/Button'

export const metadata: Metadata = generatePageMetadata({
  title: en.meta.projects.title,
  description: en.meta.projects.description,
  path: '/en/projects',
  lang: 'en',
})

const d = en.projects.index

export default function EnProjectsPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/en" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Projects</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">{d.h1}</h1>
            <p className="text-[19px] leading-relaxed text-neutral-600">{d.lead}</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.cards.map((card) => (
              <ProjectCard key={card.href} client={card.client} title={card.title} description={card.description} href={card.href} linkText={card.linkText} outcomes={card.outcomes} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-2">Interested in similar automation?</h2>
            <p className="text-[16px] text-neutral-600">
              See our <Link href="/en/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">services</Link>.
            </p>
          </div>
          <Button href="/en/contact" variant="primary" className="shrink-0">Contact Us</Button>
        </div>
      </section>
    </>
  )
}
