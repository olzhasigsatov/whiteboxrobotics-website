'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Dict } from '@/lib/i18n/ru'

interface HeaderProps {
  lang: 'ru' | 'en'
  dict: Dict
}

export function Header({ lang, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const prefix = lang === 'ru' ? '' : `/${lang}`

  const navLinks = [
    { label: dict.nav.services, href: `${prefix}/services` },
    { label: dict.nav.projects, href: `${prefix}/projects` },
    { label: dict.nav.training, href: `${prefix}/training` },
    { label: dict.nav.about, href: `${prefix}/about` },
    { label: dict.nav.contact, href: `${prefix}/contact` },
  ]

  const langLinks = [
    { code: 'RU', href: '/' },
    { code: 'EN', href: '/en' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-200 ${
        scrolled ? 'border-b border-neutral-200' : ''
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href={prefix || '/'}
            className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label="Whitebox Robotics — на главную"
          >
            <Image
              src="/assets/LOGO.png"
              alt="Логотип Whitebox Robotics"
              height={56}
              width={224}
              className="h-12 lg:h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Основная навигация">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-[#0A0A0A] hover:text-neutral-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Language switcher + hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-1" aria-label="Выбор языка">
              {langLinks.map((l, i) => (
                <span key={l.code} className="flex items-center">
                  {i > 0 && <span className="text-neutral-300 mx-1" aria-hidden="true">|</span>}
                  <Link
                    href={l.href}
                    className={`text-[13px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      (lang === 'ru' && l.code === 'RU') ||
                      (lang === 'en' && l.code === 'EN')
                        ? 'text-[#0A0A0A]'
                        : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                    aria-current={
                      (lang === 'ru' && l.code === 'RU') ||
                      (lang === 'en' && l.code === 'EN')
                        ? 'true'
                        : undefined
                    }
                  >
                    {l.code}
                  </Link>
                </span>
              ))}
            </div>

            {/* Hamburger button */}
            <button
              className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            >
              <span
                className={`block h-0.5 w-5 bg-[#0A0A0A] transition-transform duration-200 ${
                  menuOpen ? 'translate-y-2 rotate-45' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-[#0A0A0A] transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 w-5 bg-[#0A0A0A] transition-transform duration-200 ${
                  menuOpen ? '-translate-y-2 -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden fixed inset-0 top-20 bg-white z-40 flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Мобильное меню"
        >
          <nav className="flex flex-col gap-1 p-6" aria-label="Мобильная навигация">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-4 text-[22px] font-semibold text-[#0A0A0A] border-b border-neutral-100 hover:text-neutral-500 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4 p-6 mt-auto border-t border-neutral-100">
            {langLinks.map((l) => (
              <Link
                key={l.code}
                href={l.href}
                className={`text-[15px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  (lang === 'ru' && l.code === 'RU') ||
                  (lang === 'en' && l.code === 'EN')
                    ? 'text-[#0A0A0A]'
                    : 'text-neutral-400'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {l.code}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
