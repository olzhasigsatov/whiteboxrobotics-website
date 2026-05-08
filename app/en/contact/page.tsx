'use client'

import { useState } from 'react'
import Link from 'next/link'
import { en } from '@/lib/i18n/en'
import { SectionLabel } from '@/components/SectionLabel'
import { Button } from '@/components/Button'

const d = en.contact

export default function EnContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' })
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
      if (res.ok) { setStatus('success'); setFormData({ name: '', email: '', company: '', message: '' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-3">
          <ol className="flex items-center gap-2 text-[13px] text-neutral-500">
            <li><Link href="/en" className="hover:text-neutral-700 transition-colors">Home</Link></li>
            <li aria-hidden="true">·</li>
            <li className="text-[#0A0A0A] font-medium" aria-current="page">Contact</li>
          </ol>
        </div>
      </nav>

      <section className="py-16 lg:py-24 border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-semibold tracking-tight leading-none mb-8">{d.hero.h1}</h1>
            <p className="text-[19px] leading-relaxed text-neutral-600">{d.hero.lead}</p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div className="p-8 border border-neutral-200 bg-neutral-50">
                  <p className="text-[17px] text-[#0A0A0A]">{d.form.successMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="en-name" className="text-[14px] font-medium text-[#0A0A0A]">{d.form.name} *</label>
                      <input id="en-name" name="name" type="text" required value={formData.name} onChange={handleChange} placeholder={d.form.namePlaceholder} className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="en-email" className="text-[14px] font-medium text-[#0A0A0A]">{d.form.email} *</label>
                      <input id="en-email" name="email" type="email" required value={formData.email} onChange={handleChange} placeholder={d.form.emailPlaceholder} className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="en-company" className="text-[14px] font-medium text-[#0A0A0A]">{d.form.company}</label>
                    <input id="en-company" name="company" type="text" value={formData.company} onChange={handleChange} placeholder={d.form.companyPlaceholder} className="h-12 px-4 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="en-message" className="text-[14px] font-medium text-[#0A0A0A]">{d.form.message} *</label>
                    <textarea id="en-message" name="message" required rows={6} value={formData.message} onChange={handleChange} placeholder={d.form.messagePlaceholder} className="px-4 py-3 border border-neutral-200 bg-white text-[#0A0A0A] text-[16px] placeholder:text-neutral-400 focus:outline-none focus:border-[#0A0A0A] transition-colors resize-none" />
                  </div>
                  {status === 'error' && <p className="text-[14px] text-red-600" role="alert">{d.form.errorMessage}</p>}
                  <Button type="submit" variant="primary" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending...' : d.form.submit}
                  </Button>
                </form>
              )}
            </div>
            <div className="lg:col-span-5">
              <SectionLabel className="mb-6">{d.info.label}</SectionLabel>
              <div className="flex flex-col gap-6">
                <p className="text-[17px] font-semibold text-[#0A0A0A]">{d.info.contact}</p>
                <div className="flex flex-col gap-3">
                  <div>
                    <p className="text-[13px] text-neutral-500 mb-1">Phone</p>
                    <a href={`tel:${d.info.phone.replace(/\s/g, '')}`} className="text-[17px] text-[#0A0A0A] hover:text-neutral-500 transition-colors">{d.info.phone}</a>
                  </div>
                  <div>
                    <p className="text-[13px] text-neutral-500 mb-1">Email</p>
                    <a href={`mailto:${d.info.email}`} className="text-[17px] text-[#0A0A0A] hover:text-neutral-500 transition-colors">{d.info.email}</a>
                  </div>
                  <div>
                    <p className="text-[13px] text-neutral-500 mb-1">Hours</p>
                    <p className="text-[17px] text-[#0A0A0A]">{d.info.hours}</p>
                  </div>
                  <div>
                    <p className="text-[13px] text-neutral-500 mb-1">Location</p>
                    <p className="text-[17px] text-[#0A0A0A]">{d.info.location}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-neutral-200">
                  <p className="text-[15px] text-neutral-600">
                    Learn more about our{' '}
                    <Link href="/en/services" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">services</Link>{' '}
                    and <Link href="/en/projects" className="underline underline-offset-4 hover:text-neutral-500 transition-colors">projects</Link>.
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
