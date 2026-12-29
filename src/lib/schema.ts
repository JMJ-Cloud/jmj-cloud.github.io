// schema.ts
// Builders for schema.org structured data (JSON-LD). Only describe what the page shows.
import { COMPANY, PEOPLE, SITE_URL, findAuthors, type Person } from './site';

type Node = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const absolute = (path: string) => new URL(path, SITE_URL).href;
const personId = (person: Person) => `${SITE_URL}/about/#${person.slug}`;

export function organizationSchema(): Node {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: `${SITE_URL}/`,
    logo: absolute(COMPANY.logo),
    description: COMPANY.description,
    founder: PEOPLE.map((person) => ({ '@id': personId(person), '@type': 'Person', name: person.name })),
    sameAs: COMPANY.sameAs,
  };
}

export function websiteSchema(): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': ORG_ID },
  };
}

export function personSchema(person: Person): Node {
  return {
    '@type': 'Person',
    '@id': personId(person),
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.bio,
    image: absolute(person.image),
    url: personId(person),
    sameAs: [person.linkedin],
  };
}

interface ArticleInput {
  type: 'BlogPosting' | 'Article';
  headline: string;
  description: string;
  url: string;
  published: Date;
  modified?: Date;
  author?: string;
}

export function articleSchema(input: ArticleInput): Node {
  const people = findAuthors(input.author ?? '');
  return {
    '@type': input.type,
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: input.url,
    url: input.url,
    image: absolute('/images/og-default.png'),
    datePublished: input.published.toISOString(),
    dateModified: (input.modified ?? input.published).toISOString(),
    author: people.length > 0 ? people.map(personSchema) : { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
  };
}

export function serviceSchema(input: { name: string; description: string; url: string }): Node {
  return {
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: input.url,
    provider: { '@id': ORG_ID },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}
