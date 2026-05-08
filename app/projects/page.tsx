import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { SectionLabel } from '@/components/SectionLabel'
import { ProjectCard } from '@/components/ProjectCard'
import { Button } from '@/components/Button'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.projects.title,
  description: ru.meta.projects.description,
  path: '/projects',
  lang: 'ru',
})

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'Проекты', item: 'https://whitebox-robotics.kz/projects' },
  ],
}

const d = ru.projects.index

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Проекты</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">
              {d.h1}
            </h1>
            <p className="text-[19px] leading-relaxed text-neutral-600">
              {d.lead}
            </p>
          </div>
        </div>
      </section>

      {/* Project cards */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.cards.map((card) => (
              <ProjectCard
                key={card.href}
                client={card.client}
                title={card.title}
                description={card.description}
                href={card.href}
                linkText={card.linkText}
                outcomes={card.outcomes}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="py-16 lg:py-24 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel className="mb-4">ПОДХОД</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight mb-6">
                Прозрачные системы с аудиторским следом
              </h2>
              <p className="text-[17px] leading-relaxed text-neutral-600">
                Каждый проект Whitebox Robotics строится на принципе полной прозрачности: понятная логика, детальное документирование и независимая верифицируемость всех операций. Наши клиенты — финансовые институты с высочайшими требованиями к надёжности и контролю.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="p-6 border border-neutral-200 bg-white">
                <p className="text-[15px] text-neutral-600">
                  Хотите обсудить автоматизацию вашего процесса? Ознакомьтесь с нашими{' '}
                  <Link href="/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors font-medium">
                    услугами
                  </Link>{' '}
                  или свяжитесь с нами напрямую.
                </p>
              </div>
              <Button href="/contact" variant="primary">
                Обсудить проект
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
