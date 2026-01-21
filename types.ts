export enum BrandColor {
  Orange = '#BF6230',
  Pink = '#A03D52',
  Yellow = '#D6A340',
  Brown = '#5A3A2E',
  Cream = '#F9F5F0',
}

export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/' },
  { label: 'Sobre Mim', path: '/sobre' },
  { label: 'Abordagem', path: '/abordagem' },
  { label: 'Trabalho', path: '/trabalho' },
  { label: 'Blog', path: '/blog' },
];