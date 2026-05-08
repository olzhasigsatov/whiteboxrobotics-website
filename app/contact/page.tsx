'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ru } from '@/lib/i18n/ru'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

const d = ru.contact

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', company: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Хлебные крошки" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/" className="hover:text-neutral-700 transition-colors">Главная</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Контакты</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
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

      {/* Form + Info */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Form */}
            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div className="p-8 border border-neutral-200 bg-neutral-50">
                  <p className="text-[17px] text-[#0A0A0A]">{d.form.successMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="name"
                        className="text-[14px] font-medium text-[#0A0A0A]"
                      >
                        {d.form.name} <span aria-hidden="true" className="text-neutral-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={d.form.namePlaceholder}
                        className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors duration-150"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="email"
                        className="text-[14px] font-medium text-[#0A0A0A]"
                      >
                        {d.form.email} <span aria-hidden="true" className="text-neutral-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={d.form.emailPlaceholder}
                        className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors duration-150"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="company"
                      className="text-[14px] font-medium text-[#0A0A0A]"
                    >
                      {d.form.company}
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder={d.form.companyPlaceholder}
                      className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors duration-150"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="message"
                      className="text-[14px] font-medium text-[#0A0A0A]"
                    >
                      {d.form.message} <span aria-hidden="true" className="text-neutral-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={d.form.messagePlaceholder}
                      className="px-4 py-3 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors duration-150 resize-none"
                    />
                  </div>
                  {status === 'error' && (
                    <p className="text-[14px] text-red-600" role="alert">
                      {d.form.errorMessage}
                    </p>
                  )}
                  <div>
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={status === 'loading'}
                    >
                      {status === 'loading' ? 'Отправка...' : d.form.submit}
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="lg:col-span-5">
              <SectionLabel className="mb-6">{d.info.label}</SectionLabel>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-[17px] font-semibold text-[#0A0A0A]">{d.info.contact}</p>
                </div>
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
                    <p className="text-[13px] text-neutral-500 mb-1">Время работы</p>
                    <p className="text-[17px] text-[#0A0A0A]">{d.info.hours}</p>
                  </div>
                  <div>
                    <p className="text-[13px] text-neutral-500 mb-1">Адрес</p>
                    <p className="text-[17px] text-[#0A0A0A]">{d.info.location}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-neutral-200">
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
          </div>
        </div>
      </section>
    </>
  )
}
