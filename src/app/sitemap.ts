import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

// Карта сайта для Яндекса и Google: какие страницы есть и когда они менялись.
// force-static — собрать файл при сборке, ведь сервера у нас нет.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/employers/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/privacy/`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
  ];
}
