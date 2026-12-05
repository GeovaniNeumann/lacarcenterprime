import { company, services } from './siteData';

// Domínio publicado, sem barra no final. Se mudar, atualize também
// index.html, public/robots.txt e public/sitemap.xml
export const SITE_URL = 'https://www.lacarcenterprime.com.br';

export const seo = {
  title: 'LA Car Center Prime | Oficina Mecânica no Boqueirão, Curitiba',
  description:
    'Oficina mecânica no Boqueirão, Curitiba: balanceamento, alinhamento, suspensão, freio, injeção e eletrônica. Agende pelo WhatsApp.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/lahero.webp`,
  imageAlt: 'Oficina LA Car Center Prime em Curitiba',
} as const;

/** Dados estruturados (schema.org) para a busca local */
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': `${SITE_URL}/#oficina`,
  name: company.name,
  description: seo.description,
  url: seo.url,
  image: seo.image,
  logo: `${SITE_URL}/lalogo.webp`,
  telephone: '+55-41-3501-3045',
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'R. Ten. Tito Teixeira de Castro, 750 - Boqueirão',
    addressLocality: 'Curitiba',
    addressRegion: 'PR',
    postalCode: '81650-270',
    addressCountry: 'BR',
  },
  areaServed: { '@type': 'City', name: 'Curitiba' },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Serviços automotivos',
    itemListElement: services.map((service) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: service.title, description: service.description },
    })),
  },
};