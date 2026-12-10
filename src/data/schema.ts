import { SITE_URL, person, entitySentence } from './site';
import type { Faq, Service } from './services';

export const abs = (path: string) => new URL(path, SITE_URL).href;
export const PERSON_ID = abs('/#person');
export const SITE_ID = abs('/#website');
export const BUSINESS_ID = abs('/#service');

export const personNode = (image?: string) => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  jobTitle: person.role,
  description: entitySentence,
  url: abs('/'),
  ...(image ? { image } : {}),
  email: `mailto:${person.email}`,
  sameAs: [person.upwork],
  knowsAbout: person.knowsAbout,
  hasCredential: person.certifications.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
});

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: abs('/'),
  name: 'Alina F. | Wix, Shopify & WordPress Website Designer',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
});

export const businessNode = (services: Service[]) => ({
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: 'Alina F. Web Design',
  description: entitySentence,
  url: abs('/'),
  founder: { '@id': PERSON_ID },
  logo: abs('/brand/logo-mark-1024.png'),
  image: abs('/brand/logo-light.png'),
  areaServed: 'Worldwide',
  knowsLanguage: 'en',
  email: person.email,
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: person.email, url: person.upwork, availableLanguage: 'English' },
  sameAs: [person.upwork],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web design and integration services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: abs(`/services/${s.slug}/`) },
    })),
  },
});

export const serviceNode = (s: Service) => ({
  '@type': 'Service',
  '@id': abs(`/services/${s.slug}/#service`),
  name: s.h1,
  serviceType: s.serviceType,
  description: s.lead,
  url: abs(`/services/${s.slug}/`),
  provider: { '@id': PERSON_ID },
  areaServed: 'Worldwide',
  audience: { '@type': 'BusinessAudience', name: 'Small businesses, online stores and service providers' },
});

export const faqNode = (faqs: Faq[], url: string) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbNode = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
});

export const webPageNode = (o: { path: string; name: string; description: string; type?: string; image?: string; about?: object }) => ({
  '@type': o.type ?? 'WebPage',
  '@id': `${abs(o.path)}#webpage`,
  url: abs(o.path),
  name: o.name,
  description: o.description,
  isPartOf: { '@id': SITE_ID },
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: o.image } } : {}),
  ...(o.about ? { about: o.about } : {}),
});
