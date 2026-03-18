export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  price: number;
  tags: string[];
  features: string[];
  demoUrl?: string;
  purchaseUrl: string;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'ecommerce-starter',
    title: 'E-commerce Starter',
    description: 'A complete e-commerce template with product listings, cart, and checkout flow.',
    fullDescription: 'Launch your online store with this comprehensive e-commerce starter template. Built with React and Tailwind CSS, it includes everything you need to start selling online. Features a beautiful product catalog, shopping cart with persistent state, checkout flow, and responsive design that works on all devices.',
    image: '/placeholder.svg',
    price: 0,
    tags: ['React', 'Tailwind', 'E-commerce'],
    features: [
      'Product catalog with filtering',
      'Shopping cart with local storage',
      'Responsive checkout flow',
      'Product search functionality',
      'Category navigation',
      'Mobile-first design'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: '#'
  },
  {
    id: '2',
    slug: 'portfolio-developer',
    title: 'Developer Portfolio',
    description: 'Modern portfolio template perfect for developers and designers.',
    fullDescription: 'Showcase your work with this stunning developer portfolio template. Features smooth animations, dark/light mode support, and sections for projects, skills, and contact. Perfect for developers, designers, and creative professionals looking to make a strong impression.',
    image: '/placeholder.svg',
    price: 0,
    tags: ['React', 'Portfolio', 'Animation'],
    features: [
      'Dark/Light mode toggle',
      'Smooth scroll animations',
      'Project showcase section',
      'Skills visualization',
      'Contact form integration',
      'SEO optimized'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: '#'
  },
  {
    id: '3',
    slug: 'saas-dashboard',
    title: 'SaaS Dashboard Pro',
    description: 'Professional dashboard template with charts, tables, and admin features.',
    fullDescription: 'Build your SaaS application faster with this comprehensive dashboard template. Includes beautiful charts, data tables, user management panels, and a complete admin interface. Built with modern React patterns and fully customizable components.',
    image: '/placeholder.svg',
    price: 49,
    tags: ['React', 'Dashboard', 'Charts'],
    features: [
      'Interactive charts & graphs',
      'Data tables with sorting/filtering',
      'User management interface',
      'Settings panels',
      'Notification system',
      'Role-based navigation',
      'API integration ready',
      'Premium support included'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: 'https://gumroad.com'
  },
  {
    id: '4',
    slug: 'blog-starter',
    title: 'Blog Theme Premium',
    description: 'Beautiful blog template with markdown support and category filtering.',
    fullDescription: 'Create a stunning blog with this premium theme. Features beautiful typography, markdown rendering, category and tag filtering, search functionality, and social sharing. Perfect for writers, bloggers, and content creators.',
    image: '/placeholder.svg',
    price: 29,
    tags: ['React', 'Blog', 'Markdown'],
    features: [
      'Markdown content support',
      'Category & tag filtering',
      'Search functionality',
      'Social sharing buttons',
      'Newsletter signup',
      'Related posts section',
      'Reading time estimate',
      'SEO optimized'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: 'https://gumroad.com'
  },
  {
    id: '5',
    slug: 'landing-page-starter',
    title: 'Landing Page Starter',
    description: 'High-converting landing page template with sections for features and pricing.',
    fullDescription: 'Convert visitors into customers with this optimized landing page template. Includes hero section, feature highlights, pricing tables, testimonials, and a call-to-action footer. Designed for maximum conversion and easy customization.',
    image: '/placeholder.svg',
    price: 0,
    tags: ['React', 'Landing', 'Marketing'],
    features: [
      'Hero section with CTA',
      'Feature highlights grid',
      'Pricing table component',
      'Testimonials carousel',
      'FAQ accordion',
      'Newsletter signup'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: '#'
  },
  {
    id: '6',
    slug: 'agency-template',
    title: 'Agency Template Pro',
    description: 'Complete agency website with case studies, team, and service pages.',
    fullDescription: 'Present your agency professionally with this complete template. Includes pages for services, case studies, team members, and contact. Features smooth animations, client testimonials, and a portfolio gallery to showcase your best work.',
    image: '/placeholder.svg',
    price: 59,
    tags: ['React', 'Agency', 'Business'],
    features: [
      'Service showcase pages',
      'Case study templates',
      'Team member profiles',
      'Client testimonials',
      'Portfolio gallery',
      'Contact form with validation',
      'Blog integration ready',
      'Multi-page navigation'
    ],
    demoUrl: 'https://example.com/demo',
    purchaseUrl: 'https://gumroad.com'
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(product => product.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit: number = 3): Product[] {
  return products
    .filter(product => product.slug !== currentSlug)
    .slice(0, limit);
}
