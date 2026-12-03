import type { NavItem } from '~/types';

export const primaryNav: NavItem[] = [
  { label: 'Start', href: '/' },
  { label: 'O nas', href: '/about/', anchor: '#about' },
  { label: 'Usługi', href: '/services/', anchor: '#services' },
  { label: 'Realizacje', href: '/work/', anchor: '#work' },
  { label: 'Blog', href: '/journal/', anchor: '#journal' },
  { label: 'Kontakt', href: '/contact/' },
];

export const mobileExtraNav: NavItem[] = [
  { label: 'Jak pracujemy', href: '/about/#process' },
  { label: 'Opinie klientów', href: '/about/#testimonials' },
  { label: 'FAQ', href: '/contact/#faq' },
];

export const footerNav = {
  explore: [
    { label: 'O nas', href: '/about/' },
    { label: 'Usługi', href: '/services/' },
    { label: 'Realizacje', href: '/work/' },
    { label: 'Blog', href: '/journal/' },
    { label: 'Kontakt', href: '/contact/' },
  ] satisfies NavItem[],
  legal: [
    { label: 'Polityka prywatności', href: '/privacy/' },
    { label: 'Regulamin', href: '/terms/' },
    { label: 'RSS', href: '/rss.xml' },
  ] satisfies NavItem[],
};
