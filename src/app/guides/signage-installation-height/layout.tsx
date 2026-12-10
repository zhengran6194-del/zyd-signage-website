import type { Metadata } from 'next';
import { buildPageMetadata, ogImages, siteConfig } from '@/config/site';
import JsonLd from '@/components/JsonLd';

const path = '/guides/signage-installation-height';
const title = 'Wayfinding Sign Installation Height: Practical Reference Lines';
const description = 'Plan wall, overhead, freestanding and accessible wayfinding sign heights with practical references and a clear reminder to confirm local code.';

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
