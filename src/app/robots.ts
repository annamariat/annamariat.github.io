import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

// Правила для поисковых роботов: индексировать можно всё, карта сайта — вот здесь.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
