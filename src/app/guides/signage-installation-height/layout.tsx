import type { Metadata } from 'next';
import { buildPageMetadata, ogImages, siteConfig } from '@/config/site';
import JsonLd from '@/components/JsonLd';

const path = '/guides/signage-installation-height';
const title = 'Sign Installation Height Guide: Wall & Overhead Signs';
const description = 'How high should wayfinding signs be mounted? Compare wall, overhead and freestanding sign heights in a reference table, with accessibility and site checks.';

export const metadata: Metadata = buildPageMetadata({ title, description, path, image: ogImages.system, type: 'article' });

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  const url = `${siteConfig.url}${path}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteConfig.url}/guides` },
          { '@type': 'ListItem', position: 3, name: title, item: url },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: title,
        description,
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: 'Aaron' },
        publisher: { '@id': `${siteConfig.url}/#organization` },
        datePublished: '2026-12-09',
        dateModified: '2026-12-10',
      },
    ],
  };

  return <><JsonLd data={data} />{children}</>;
}
