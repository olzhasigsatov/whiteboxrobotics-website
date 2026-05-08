import type { Metadata } from 'next'
import { ru } from '@/lib/i18n/ru'
import { generatePageMetadata } from '@/lib/metadata'

export const contactMetadata: Metadata = generatePageMetadata({
  title: ru.meta.contact.title,
  description: ru.meta.contact.description,
  path: '/contact',
  lang: 'ru',
})
