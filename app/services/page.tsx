import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.services.title,
  description: ru.meta.services.description,
  path: '/services',
  lang: 'ru',
})

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  provider: {
    '@type': 'Organization',
    name: 'Whitebox Robotics',
    url: 'https://whitebox-robotics.kz',
  },
  serviceType: 'RPA Development and Algorithmic Trading Systems',
  areaServed: {
    '@type': 'Country',
    name: 'Kazakhstan',
  },
  description: ru.meta.services.description,
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'Услуги', item: 'https://whitebox-robotics.kz/services' },
  ],
}

const d = ru.services

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Услуги</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">
              {d.hero.h1}
            </h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 max-w-2xl">
              {d.hero.lead}
            </p>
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
                  <div className="text-[13px] font-medium text-neutral-400 mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight mb-4">
                    {block.h2}
                  </h2>
                  <p className="text-[17px] leading-relaxed text-neutral-600">
                    {block.description}
                  </p>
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

      {/* Divider */}
      <div className="border-t border-neutral-200" />

      {/* How we work */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-14">
            <SectionLabel className="mb-4">{d.howWeWork.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {d.howWeWork.h2}
            </h2>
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

      {/* CTA */}
      <section className="py-20 lg:py-24 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight mb-2">
              Готовы обсудить вашу задачу?
            </h2>
            <p className="text-[17px] text-neutral-600">
              Расскажите о процессе — мы предложим решение. Смотрите также наши{' '}
              <Link href="/projects" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">
                реализованные проекты
              </Link>.
            </p>
          </div>
          <Button href="/contact" variant="primary" className="shrink-0">
            Связаться с нами
          </Button>
        </div>
      </section>
    </>
  )
}
