import { education, profile } from '@/data/profile';
import { SITE_URL } from '@/data/site';

/**
 * Структурированные данные (JSON-LD) по словарю schema.org.
 * Посетитель их не видит, а поисковик понимает: «это страница человека,
 * вот его имя, профессия, город и навыки». См. docs/app/guides/json-ld.md
 */
export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.brand,
    jobTitle: profile.role,
    alumniOf: education.map((e) => ({ '@type': 'EducationalOrganization', name: e.place })),
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/anna.webp`,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: 'RU' },
    sameAs: [profile.github, profile.fl, profile.telegram && `https://t.me/${profile.telegram}`].filter(Boolean),
    knowsAbout: ['React', 'Next.js', 'Vue', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Playwright'],
  };

  return (
    <script
      type="application/ld+json"
      // заменяем «<», чтобы строка из данных не могла закрыть тег script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  );
}
