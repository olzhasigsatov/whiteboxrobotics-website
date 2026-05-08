import type { Metadata } from 'next'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

export const metadata: Metadata = generatePageMetadata({
  title: en.meta.about.title,
  description: en.meta.about.description,
  path: '/en/about',
  lang: 'en',
})

const d = en.about

export default function EnAboutPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/en" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">About</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight leading-none mb-8">{d.hero.h1}</h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 max-w-2xl">{d.hero.lead}</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.principles.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">{d.principles.h2}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200">
            {d.principles.points.map((point, i) => (
              <div key={i} className="bg-white p-8 lg:p-10 flex flex-col gap-3">
                <div className="text-[13px] font-medium text-neutral-400">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="text-2xl font-semibold text-[#0A0A0A]">{point.title}</h3>
                <p className="text-[16px] leading-relaxed text-neutral-600">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.timeline.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">{d.timeline.h2}</h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200">
            {d.timeline.stages.map((stage, i) => (
              <li key={i} className="bg-white p-8 flex flex-col gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-medium text-neutral-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[13px] font-medium text-neutral-500 uppercase tracking-wide">{stage.duration}</span>
                </div>
                <h3 className="text-xl font-semibold text-[#0A0A0A]">{stage.title}</h3>
                <ul className="flex flex-col gap-2 mt-1">
                  {stage.tasks.map((task, j) => (
                    <li key={j} className="text-[15px] leading-relaxed text-neutral-700 flex gap-2 before:content-['—'] before:text-neutral-400">
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.team.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">{d.team.h2}</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {d.team.members.map((member) => (
              <div key={member.name} className="flex flex-col gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[#0A0A0A]">{member.name}</h3>
                  <p className="text-[15px] text-neutral-500 mt-1">{member.role}</p>
                </div>
                <p className="text-[17px] leading-relaxed text-neutral-700">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionLabel className="mb-4">{d.details.label}</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight mb-8">{d.details.h2}</h2>
              <dl className="flex flex-col divide-y divide-neutral-200">
                {d.details.items.map((item) => (
                  <div key={item.label} className="py-4 grid grid-cols-2 gap-4">
                    <dt className="text-[15px] text-neutral-500">{item.label}</dt>
                    <dd className="text-[15px] text-[#0A0A0A] font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col justify-center gap-6">
              <h3 className="text-xl font-semibold">Get in touch</h3>
              <p className="text-[17px] leading-relaxed text-neutral-600">
                Ready to discuss automation? See our{' '}
                <Link href="/en/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">services</Link>.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="/en/contact" variant="primary">Contact Us</Button>
                <Button href="/en/projects" variant="secondary">Our Projects</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
