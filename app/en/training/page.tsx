import type { Metadata } from 'next'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

export const metadata: Metadata = generatePageMetadata({
  title: en.meta.training.title,
  description: en.meta.training.description,
  path: '/en/training',
  lang: 'en',
})

const d = en.training

export default function EnTrainingPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/en" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Training</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">{d.hero.h1}</h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 max-w-2xl">{d.hero.lead}</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <SectionLabel className="mb-12">TRAINING PROGRAMS</SectionLabel>
          <div className="flex flex-col divide-y divide-neutral-200">
            {d.programs.map((program, i) => (
              <div key={program.id} id={program.id} className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-1">
                  <span className="text-[13px] font-medium text-neutral-400">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#0A0A0A]">{program.title}</h2>
                </div>
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <p className="text-[17px] leading-relaxed text-neutral-700">{program.description}</p>
                  <p className="text-[15px] text-neutral-500 border-t border-neutral-100 pt-4">{program.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 border-t border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-2">Ready to enroll?</h2>
            <p className="text-[16px] text-neutral-600">
              {d.contact.text} See our <Link href="/en/about" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">team</Link>.
            </p>
          </div>
          <Button href={d.contact.href} variant="primary" className="shrink-0">{d.contact.linkText}</Button>
        </div>
      </section>
    </>
  )
}
