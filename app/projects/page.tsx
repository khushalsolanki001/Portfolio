import type { Metadata } from 'next'
import { JsonLd } from '@/components/json-ld'
import { ProjectsPage } from '@/components/projects-page'
import { SITE_URL, allProjects } from '@/lib/content'

const TITLE = 'Projects: Products, Games & Experiments'
const DESCRIPTION = 'Products, games, and web experiences by Khushal Solanki, including OpenKhata, ChillGPT Empire, UniFlow, Factara, Volphy Studio, and interactive web builds.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/projects' },
  openGraph: { type: 'website', url: '/projects', siteName: 'Khushal Solanki', title: `${TITLE} | Khushal Solanki`, description: DESCRIPTION, images: [{ url: '/opengraph-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Khushal Solanki`, description: DESCRIPTION, images: ['/opengraph-image.png'] },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}/projects`,
  url: `${SITE_URL}/projects`,
  name: 'Projects by Khushal Solanki',
  description: DESCRIPTION,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: allProjects.map((project, index) => ({
      '@type': 'ListItem', position: index + 1,
      item: { '@type': 'CreativeWork', name: project.title, description: project.description, genre: project.category, author: { '@id': `${SITE_URL}/#person` }, ...(project.source ? { url: project.source } : {}) },
    })),
  },
}

export default function Page() {
  return <><JsonLd data={structuredData} /><ProjectsPage /></>
}
