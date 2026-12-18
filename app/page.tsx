import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { Portfolio } from '@/components/portfolio'
import { EMAIL, SITE_NAME, SITE_URL, SOCIALS, focusAreas } from '@/lib/content'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: 'Portfolio of Khushal Solanki, AI-native builder and product developer.',
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Khushal Solanki',
      url: SITE_URL,
      email: `mailto:${EMAIL}`,
      jobTitle: 'AI-Native Builder & Product Developer',
      description: 'AI-native builder and product developer creating cross-platform software, games, and Web3 experiments.',
      address: { '@type': 'PostalAddress', addressLocality: 'Bhavnagar', addressRegion: 'Gujarat', addressCountry: 'IN' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Noble University' },
      knowsAbout: focusAreas,
      sameAs: SOCIALS,
    },
  ],
}

export default function Page() {
  return (
    <>
      <JsonLd data={structuredData} />
      <Portfolio />
    </>
  )
}
