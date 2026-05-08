import type { Metadata } from 'next'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'
import { JsonLd } from '@/components/JsonLd'

export const metadata: Metadata = generatePageMetadata({
  title: ru.meta.contact.title,
  description: ru.meta.contact.description,
  path: '/contact',
  lang: 'ru',
})

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://whitebox-robotics.kz' },
    { '@type': 'ListItem', position: 2, name: 'Контакты', item: 'https://whitebox-robotics.kz/contact' },
  ],
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  )
}
