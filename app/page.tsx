import type { Metadata } from 'next'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { Button } from '@/components/Button'
import { SectionLabel } from '@/components/SectionLabel'
import { ProjectCard } from '@/components/ProjectCard'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.home.title,
  description: ru.meta.home.description,
  path: '/',
  lang: 'ru',
})

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Whitebox Robotics',
  legalName: 'ТОО «Whitebox Robotics»',
  url: 'https://whitebox-robotics.kz',
  logo: 'https://whitebox-robotics.kz/assets/LOGO.png',
  description: ru.meta.home.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Астана',
    addressCountry: 'KZ',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+77017970195',
    email: 'olzhasigsatov@gmail.com',
    contactType: 'customer service',
    availableLanguage: ['Russian', 'English'],
  },
  founder: {
    '@type': 'Person',
    name: 'Олжас Игсатов',
    jobTitle: 'Основатель и директор',
  },
  sameAs: [],
}

const d = ru.home

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationSchema} />

      {/* Hero */}
      <section className="py-24 lg:py-40">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">
              {d.hero.h1}
            </h1>
            <p className="text-[19px] leading-relaxed text-neutral-600 mb-10 max-w-xl">
              {d.hero.subhead}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href={d.hero.ctaPrimaryHref} variant="primary">
                {d.hero.ctaPrimary}
              </Button>
              <Button href={d.hero.ctaSecondaryHref} variant="secondary">
                {d.hero.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-neutral-200" />

      {/* Services section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.services.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight">
              {d.services.h2}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-200">
            {d.services.cards.map((card, i) => (
              <div key={i} className="bg-white p-8 flex flex-col gap-3">
                <div className="text-[13px] font-medium text-neutral-400 mb-1">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="text-2xl font-semibold text-[#0A0A0A]">{card.title}</h3>
                <p className="text-[16px] leading-relaxed text-neutral-600">{card.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/services"
              className="text-[15px] font-medium text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Все услуги →
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-neutral-200" />

      {/* Projects section */}
      <section className="py-24 lg:py-32 bg-neutral-50">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12">
            <SectionLabel className="mb-4">{d.projects.label}</SectionLabel>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight max-w-2xl">
              {d.projects.h2}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {d.projects.cards.map((card) => (
              <ProjectCard
                key={card.href}
                client={card.client}
                title={card.title}
                description={card.description}
                href={card.href}
                linkText={d.projects.more}
              />
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/projects"
              className="text-[15px] font-medium text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Все проекты →
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-neutral-200" />

      {/* Training section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionLabel className="mb-4">{d.training.label}</SectionLabel>
              <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
                {d.training.h2}
              </h2>
              <p className="text-[17px] leading-relaxed text-neutral-600 mb-8">
                {d.training.paragraph}
              </p>
              <Link
                href={d.training.ctaHref}
                className="text-[15px] font-medium text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {d.training.cta}
              </Link>
            </div>
            <div>
              <ul className="flex flex-col divide-y divide-neutral-200">
                {d.training.programs.map((program, i) => (
                  <li key={i} className="py-4 flex items-center gap-4">
                    <span className="text-[13px] font-medium text-neutral-400 shrink-0 w-6">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[16px] text-[#0A0A0A]">{program}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-[#0A0A0A] py-20 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-white max-w-lg">
            {d.cta.h2}
          </h2>
          <Button
            href={d.cta.href}
            variant="secondary"
            className="border-white text-white hover:bg-white hover:text-[#0A0A0A] shrink-0"
          >
            {d.cta.button}
          </Button>
        </div>
      </section>
    </>
  )
}
