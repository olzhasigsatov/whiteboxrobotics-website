import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.about.title,
  description: ru.meta.about.description,
  path: '/about',
  lang: 'ru',
})

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Person',
        name: 'Олжас Игсатов',
        jobTitle: 'Основатель и директор',
        worksFor: { '@type': 'Organization', name: 'Whitebox Robotics' },
        hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'CFA' },
        url: 'https://whitebox-robotics.kz/about',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Person',
        name: 'Берик Кужамжаров',
        jobTitle: 'Архитектор RPA',
        worksFor: { '@type': 'Organization', name: 'Whitebox Robotics' },
        url: 'https://whitebox-robotics.kz/about',
      },
    },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'О нас', item: 'https://whitebox-robotics.kz/about' },
  ],
}

const d = ru.about

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">О нас</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight leading-none mb-8">
              {d.hero.h1}
            </h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 max-w-2xl">
              {d.hero.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Principles (4 quadrants) */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.principles.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {d.principles.h2}
            </h2>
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

      {/* Timeline */}
      <section className="py-16 lg:py-24 border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.timeline.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {d.timeline.h2}
            </h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200">
            {d.timeline.stages.map((stage, i) => (
              <li key={i} className="bg-white p-8 flex flex-col gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-[13px] font-medium text-neutral-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[13px] font-medium text-neutral-500 uppercase tracking-wide">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#0A0A0A]">{stage.title}</h3>
                <ul className="flex flex-col gap-2 mt-1">
                  {stage.tasks.map((task, j) => (
                    <li
                      key={j}
                      className="text-[15px] leading-relaxed text-neutral-700 flex gap-2 before:content-['—'] before:text-neutral-400"
                    >
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.team.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {d.team.h2}
            </h2>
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

      {/* Company details */}
      <section className="py-16 lg:py-24 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionLabel className="mb-4">{d.details.label}</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight mb-8">
                {d.details.h2}
              </h2>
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
              <div>
                <h3 className="text-xl font-semibold mb-3">Свяжитесь с нами</h3>
                <p className="text-[17px] leading-relaxed text-neutral-600 mb-6">
                  Готовы обсудить автоматизацию вашего процесса или узнать больше о наших{' '}
                  <Link href="/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">
                    услугах
                  </Link>?
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button href="/contact" variant="primary">
                    Написать нам
                  </Button>
                  <Button href="/projects" variant="secondary">
                    Наши проекты
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
