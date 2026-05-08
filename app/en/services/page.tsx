import type { Metadata } from 'next'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

export const metadata: Metadata = generatePageMetadata({
  title: en.meta.services.title,
  description: en.meta.services.description,
  path: '/en/services',
  lang: 'en',
})

const d = en.services

export default function EnServicesPage() {
  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/en" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Services</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">{d.hero.h1}</h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 max-w-2xl">{d.hero.lead}</p>
          </div>
        </div>
      </section>

      {/* Service blocks */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col divide-y divide-neutral-200">
            {d.blocks.map((block, i) => (
              <div key={block.id} id={block.id} className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                <div>
                  <div className="text-[13px] font-medium text-neutral-400 mb-4">{String(i + 1).padStart(2, '0')}</div>
                  <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight mb-4">{block.h2}</h2>
                  <p className="text-[17px] leading-relaxed text-neutral-600">{block.description}</p>
                </div>
                <div className="flex flex-col justify-center">
                  <ul className="flex flex-col gap-3">
                    {block.bullets.map((bullet, j) => (
                      <li key={j} className="flex items-start gap-3 text-[16px] text-[#0A0A0A]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-neutral-200" />

      {/* How we work */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionLabel className="mb-4">{d.howWeWork.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">{d.howWeWork.h2}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200">
            {d.howWeWork.steps.map((step) => (
              <div key={step.number} className="bg-neutral-50 p-8 flex flex-col gap-4">
                <div className="text-3xl font-semibold text-neutral-300">{step.number}</div>
                <h3 className="text-xl font-semibold text-[#0A0A0A]">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-neutral-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight mb-2">Ready to discuss your project?</h2>
            <p className="text-[17px] text-neutral-600">
              See our <Link href="/en/projects" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">completed projects</Link>.
            </p>
          </div>
          <Button href="/en/contact" variant="primary" className="shrink-0">Contact Us</Button>
        </div>
      </section>
    </>
  )
}
