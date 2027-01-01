import { education, profile } from '@/data/profile';
import { prices, services } from '@/data/services';
import { SITE_URL } from '@/data/site';

/**
 * Структурированные данные (JSON-LD) по словарю schema.org.
 * Посетитель их не видит, а поисковик понимает: «это страница человека,
 * вот его имя, профессия, город и навыки — и вот какие услуги он оказывает».
 * См. docs/app/guides/json-ld.md
 */
export function JsonLd() {
  const address = { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: 'RU' };

  // Человек: кто я
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    alternateName: profile.brand,
    jobTitle: profile.role,
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.place })),
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/anna.webp`,
    email: `mailto:${profile.email}`,
    address,
    sameAs: [profile.github, profile.telegram && `https://t.me/${profile.telegram}`].filter(Boolean),
    knowsAbout: ['React', 'Next.js', 'Vue', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Playwright'],
  };

  // Услуги: что я делаю, где и почём — помогает поисковику показывать сайт заказчикам
  const service = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#service`,
    name: `${profile.brand} — разработка сайтов`,
    description: 'Сайты, лендинги и веб-приложения под ключ: от дизайна до публикации.',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-v2.jpg`,
    email: profile.email,
    address,
    areaServed: [
      { '@type': 'City', name: profile.city },
      { '@type': 'Country', name: 'Россия' },
    ],
    priceRange: prices[0].price,
    founder: { '@id': `${SITE_URL}/#person` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Услуги',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.text },
      })),
    },
  };

  const data = { '@context': 'https://schema.org', '@graph': [person, service] };

  return (
    <script
      type="application/ld+json"
      // заменяем «<» на код <, чтобы строка из данных не могла закрыть тег script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
