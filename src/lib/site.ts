// site.ts
// Facts about the company and its people, used in page copy, structured data and author bios.
// Keep the description identical on LinkedIn, Clutch, G2 and other outside profiles.

export const SITE_URL = 'https://jmjcloud.com';

export const COMPANY = {
  name: 'JMJ Cloud',
  legalName: 'JMJ Cloud Inc.',
  logo: '/images/JMJ_Cloud_Blue.png',
  description:
    'JMJ Cloud is an Oracle consulting firm led from Austin, Texas. It adds AI assistants to Oracle APEX apps, cleans up ERP data with Claude, sets up Claude Code for Oracle development teams, and builds and integrates systems on E-Business Suite and Fusion Cloud.',
  sameAs: ['https://www.linkedin.com/company/jmjcloud'],
};

export interface Person {
  slug: string;
  name: string;
  jobTitle: string;
  bio: string;
  image: string;
  linkedin: string;
}

export const PEOPLE: Person[] = [
  {
    slug: 'jamie-stokes',
    name: 'Jamie Stokes',
    jobTitle: 'Co-Founder, JMJ Cloud',
    bio: 'Jamie works with clients on modernizing and extending their Oracle ERP systems.',
    image: '/images/jstokes_linkedin.jpeg',
    linkedin: 'https://www.linkedin.com/in/jamiestokes/',
  },
  {
    slug: 'matt-paine',
    name: 'Matt Paine',
    jobTitle: 'Co-Founder, JMJ Cloud',
    bio: 'Matt is an Oracle ERP Cloud solution architect specializing in General Ledger, Accounts Payable, Cloud Expenses and Project Portfolio Management.',
    image: '/images/mpaine_linkedin.jpeg',
    linkedin: 'https://www.linkedin.com/in/matt-paine-a12ab17/',
  },
  {
    slug: 'jon-dixon',
    name: 'Jon Dixon',
    jobTitle: 'Retired Co-Founder, JMJ Cloud',
    bio: 'Jon co-founded JMJ Cloud and spent years building and extending Oracle solutions with APEX and ORDS.',
    image: '/images/jdixon_linkedin.jpeg',
    linkedin: 'https://www.linkedin.com/in/dixonjd/',
  },
];

// "Jon Dixon and Matt Paine" -> both people. Returns an empty list for "JMJ Cloud".
export function findAuthors(author: string): Person[] {
  return author
    .split(/\s+and\s+|,\s*/)
    .map((name) => PEOPLE.find((person) => person.name === name.trim()))
    .filter((person): person is Person => person !== undefined);
}
