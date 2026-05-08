import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.training.title,
  description: ru.meta.training.description,
  path: '/training',
  lang: 'ru',
})

const courseSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Образовательные программы Whitebox Robotics',
  description: ru.meta.training.description,
  provider: {
    '@type': 'Organization',
    name: 'Whitebox Robotics',
    url: 'https://whitebox-robotics.kz',
  },
  itemListElement: ru.training.programs.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Course',
      name: p.title,
      description: p.description,
      provider: {
        '@type': 'Organization',
        name: 'Whitebox Robotics',
      },
    },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'Обучение', item: 'https://whitebox-robotics.kz/training' },
  ],
}

const d = ru.training

export default function TrainingPage() {
  return (
    <>
      <JsonLd data={courseSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Обучение</li>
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

      {/* Programs */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <SectionLabel className="mb-12">ПРОГРАММЫ ОБУЧЕНИЯ</SectionLabel>
          <div className="flex flex-col divide-y divide-neutral-200">
            {d.programs.map((program, i) => (
              <div key={program.id} id={program.id} className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                <div className="lg:col-span-1">
                  <span className="text-[13px] font-medium text-neutral-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                    {program.title}
                  </h2>
                </div>
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <p className="text-[17px] leading-relaxed text-neutral-700">
                    {program.description}
                  </p>
                  <p className="text-[15px] text-neutral-500 border-t border-neutral-100 pt-4">
                    {program.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel className="mb-4">ЗАПИСЬ НА ОБУЧЕНИЕ</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight mb-4">
                Как записаться
              </h2>
              <p className="text-[17px] leading-relaxed text-neutral-600 mb-6">
                {d.contact.text} Наши программы проводятся в очном и онлайн-форматах. Расписание и детали — по запросу.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href={d.contact.href} variant="primary">
                  {d.contact.linkText}
                </Button>
                <Button href="/about" variant="secondary">
                  О компании
                </Button>
              </div>
            </div>
            <div className="p-8 border border-neutral-200 bg-white">
              <h3 className="text-xl font-semibold mb-4">Контактная информация</h3>
              <div className="flex flex-col gap-3 text-[16px] text-neutral-700">
                <p>{ru.contact.info.contact}</p>
                <a
                  href={`tel:${ru.contact.info.phone.replace(/\s/g, '')}`}
                  className="text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {ru.contact.info.phone}
                </a>
                <a
                  href={`mailto:${ru.contact.info.email}`}
                  className="text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {ru.contact.info.email}
                </a>
                <p className="text-neutral-500">{ru.contact.info.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
