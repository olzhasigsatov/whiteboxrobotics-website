import Link from 'next/link'
import Image from 'next/image'
import type { Dict } from '@/lib/i18n/ru'

interface FooterProps {
  dict: Dict
  lang: 'ru' | 'en'
}

export function Footer({ dict, lang }: FooterProps) {
  const f = dict.footer

  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 mb-12 pb-12 border-b border-neutral-800">
          {/* Logo + tagline */}
          <div className="flex flex-col gap-4 lg:max-w-xs">
            <Link
              href={lang === 'ru' ? '/' : `/${lang}`}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent inline-block"
              aria-label="Whitebox Robotics — на главную"
            >
              <Image
                src="/assets/LOGO (BLACK).png"
                alt="Логотип Whitebox Robotics"
                height={40}
                width={160}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-[15px] leading-relaxed text-neutral-400">{f.tagline}</p>
          </div>

          {/* 3-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-16">
            {/* Company */}
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                {f.company.title}
              </p>
              <ul className="flex flex-col gap-3">
                {f.company.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-neutral-300 hover:text-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contacts */}
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                {f.contacts.title}
              </p>
              <ul className="flex flex-col gap-3">
                <li>
                  <a
                    href={`tel:${f.contacts.phone.replace(/\s/g, '')}`}
                    className="text-[15px] text-neutral-300 hover:text-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {f.contacts.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${f.contacts.email}`}
                    className="text-[15px] text-neutral-300 hover:text-white transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {f.contacts.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Requisites */}
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                {f.requisites.title}
              </p>
              <ul className="flex flex-col gap-3">
                <li className="text-[15px] text-neutral-300">{f.requisites.name}</li>
                <li className="text-[15px] text-neutral-300">{f.requisites.location}</li>
                <li className="text-[15px] text-neutral-300">{f.requisites.bin}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[13px] text-neutral-500">{f.copyright}</p>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[13px] text-neutral-500 hover:text-neutral-300 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              RU
            </Link>
            <Link
              href="/en"
              className="text-[13px] text-neutral-500 hover:text-neutral-300 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              EN
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
