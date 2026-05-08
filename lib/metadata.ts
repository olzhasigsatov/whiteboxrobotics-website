import type { Metadata } from 'next'

interface PageMetadataOptions {
  title: string
  description: string
  path: string
  lang?: string
}

export function generatePageMetadata({
  title,
  description,
  path,
  lang = 'ru',
}: PageMetadataOptions): Metadata {
  const url = `https://whitebox-robotics.kz${path}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ru: `https://whitebox-robotics.kz${path.replace(/^\/en/, '')}`,
        en: `https://whitebox-robotics.kz/en${path.replace(/^\/en/, '')}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      siteName: 'Whitebox Robotics',
      locale: lang === 'en' ? 'en_US' : 'ru_RU',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
  }
}
