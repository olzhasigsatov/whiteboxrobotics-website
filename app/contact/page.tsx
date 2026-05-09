import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { SectionLabel } from '@/components/SectionLabel'

const d = ru.contact

export default function ContactPage() {
  return (
    <>
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Контакты</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">
              {d.hero.h1}
            </h1>
            <p className="text-[19px] leading-relaxed text-neutral-600">
              {d.hero.lead}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-xl">
            <SectionLabel className="mb-6">{d.info.label}</SectionLabel>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[13px] text-neutral-500 mb-1">Телефон</p>
                <a
                  href={`tel:${d.info.phone.replace(/\s/g, '')}`}
                  className="text-[17px] text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {d.info.phone}
                </a>
              </div>
              <div>
                <p className="text-[13px] text-neutral-500 mb-1">Email</p>
                <a
                  href={`mailto:${d.info.email}`}
                  className="text-[17px] text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {d.info.email}
                </a>
              </div>
              <div>
                <p className="text-[13px] text-neutral-500 mb-1">Адрес</p>
                <p className="text-[17px] text-[#0A0A0A]">{d.info.location}</p>
              </div>
            </div>
            <div className="pt-8 mt-8 border-t border-neutral-200">
              <p className="text-[15px] text-neutral-600">
                Узнайте больше о наших{' '}
                <Link href="/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">
                  услугах
                </Link>{' '}
                и{' '}
                <Link href="/projects" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">
                  реализованных проектах
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
