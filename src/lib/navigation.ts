// navigation.ts
// The one menu used by the desktop header and the mobile drawer.
// Keep it short: Blog and the full page list live in the footer.
export interface NavLink {
  href: string;
  label: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export type NavItem = NavLink | NavGroup;

export const NAV_ITEMS: NavItem[] = [
  { href: '/ai-for-oracle/', label: 'AI for Oracle' },
  {
    label: 'Services',
    links: [
      { href: '/expertise/', label: 'Expertise', description: 'Fusion, EBS, APEX and integration' },
      { href: '/software-factory/', label: 'Software Factory', description: 'How we build with AI agents' },
      { href: '/products/', label: 'Products', description: 'Tools and accelerators for Fusion' },
    ],
  },
  { href: '/portfolio/', label: 'Portfolio' },
  { href: '/about/', label: 'About' },
];

export const NAV_ACTION: NavLink = { href: '/contact/', label: 'Talk to Us' };

export const isGroup = (item: NavItem): item is NavGroup => 'links' in item;
