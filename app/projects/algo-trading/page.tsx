import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { Button } from '@/components/Button'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.algoTrading.title,
  description: ru.meta.algoTrading.description,
  path: '/projects/algo-trading',
  lang: 'ru',
})

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: 'Algo Trading Bot — Алгоритмическая торговля на рынках Казахстана и США',
  description: ru.meta.algoTrading.description,
  author: {
    '@type': 'Organization',
    name: 'Whitebox Robotics',
    url: 'https://whitebox-robotics.kz',
  },
  url: 'https://whitebox-robotics.kz/projects/algo-trading',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'Проекты', item: 'https://whitebox-robotics.kz/projects' },
    { '@type': 'ListItem', position: 3, name: 'Algo Trading Bot', item: 'https://whitebox-robotics.kz/projects/algo-trading' },
  ],
}

const d = ru.projects.algoTrading

export default function AlgoTradingPage() {
  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li><Link href="/projects" className="hover:text-neutral-700 transition-colors">Проекты</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Algo Trading Bot</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 mb-6">
              {d.sub}
            </p>
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">
              {d.h1}
            </h1>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <article className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl flex flex-col gap-16">
            {d.sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-2xl font-semibold tracking-tight mb-4 text-[#0A0A0A]">
                  {section.title}
                </h2>
                <p className="text-[17px] leading-relaxed text-neutral-700">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </article>

      {/* Footer nav */}
      <div className="border-t border-neutral-200 py-12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            href="/projects/freedom-bot"
            className="text-[15px] font-medium text-neutral-500 hover:text-[#0A0A0A] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            ← Freedom Bot
          </Link>
          <Link
            href="/projects"
            className="text-[15px] font-medium text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Все проекты →
          </Link>
        </div>
      </div>

      {/* CTA */}
      <section className="bg-neutral-50 py-16 lg:py-20 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-2">
              Хотите аналогичную систему?
            </h2>
            <p className="text-[16px] text-neutral-600">
              Расскажите о вашей задаче — мы разработаем решение. Узнайте больше о наших{' '}
              <Link href="/training" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">
                учебных программах
              </Link>{' '}
              по алгоритмической торговле.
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
