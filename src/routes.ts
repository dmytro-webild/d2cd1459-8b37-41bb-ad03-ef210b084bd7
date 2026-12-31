export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/products', label: 'Products', pageFile: 'ProductsPage' },
  { path: '/our-work', label: 'Our Work', pageFile: 'OurWorkPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
