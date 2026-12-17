export const gates = [
  { href: '/blog', title: 'Blog', icon: 'book', color: '#69eaff', hue: 0 },
  { href: '/projects', title: 'Projects', icon: 'folder', color: '#e2aeff', hue: 75 },
  { href: '/tags', title: 'Tags', icon: 'tag', color: '#ffce61', hue: 201 },
  { href: '/about', title: 'About', icon: 'person', color: '#6dffac', hue: -57 },
] as const

const headerNavLinks = [
  { href: '/', title: 'Home', icon: 'portal', color: '#ffda73' },
  ...gates,
] as const

export default headerNavLinks
