export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export const posts: Post[] = [
  {
    id: '1',
    slug: 'building-scalable-react-applications',
    title: 'Building Scalable React Applications',
    excerpt: 'Learn the best practices and patterns for building React applications that scale with your team and codebase.',
    content: `
      <p>Building scalable React applications requires careful planning and adherence to best practices. In this comprehensive guide, we'll explore the key principles that help your codebase grow sustainably.</p>
      
      <h2>Component Architecture</h2>
      <p>The foundation of a scalable React application lies in its component architecture. By breaking down your UI into small, reusable components, you create a flexible system that's easy to maintain and extend.</p>
      
      <h3>Key Principles:</h3>
      <ul>
        <li><strong>Single Responsibility:</strong> Each component should do one thing well</li>
        <li><strong>Composition over Inheritance:</strong> Build complex UIs by composing simple components</li>
        <li><strong>Props Down, Events Up:</strong> Maintain predictable data flow</li>
      </ul>
      
      <h2>State Management</h2>
      <p>As your application grows, state management becomes crucial. Consider using React Context for simple state sharing, and tools like Redux or Zustand for complex state logic.</p>
      
      <h2>Code Organization</h2>
      <p>Organize your code by feature rather than by type. This co-locates related code and makes it easier to understand and modify specific features.</p>
      
      <pre><code>src/
  features/
    auth/
      components/
      hooks/
      utils/
    products/
      components/
      hooks/
      utils/</code></pre>
      
      <h2>Performance Optimization</h2>
      <p>Use React.memo, useMemo, and useCallback strategically to prevent unnecessary re-renders. Profile your application regularly to identify bottlenecks.</p>
      
      <h2>Conclusion</h2>
      <p>Building scalable React applications is a journey, not a destination. Start with good foundations, iterate based on feedback, and always keep learning.</p>
    `,
    image: '/placeholder.svg',
    category: 'Development',
    date: '2024-01-15',
    readTime: '8 min read',
    author: 'Trishan'
  },
  {
    id: '2',
    slug: 'wordpress-vs-nextjs-when-to-use-what',
    title: 'WordPress vs Next.js: When to Use What',
    excerpt: 'A comprehensive comparison of WordPress and Next.js to help you choose the right platform for your project.',
    content: `
      <p>Choosing between WordPress and Next.js can be challenging. Both are powerful platforms, but they serve different purposes and audiences. Let's break down when to use each.</p>
      
      <h2>WordPress: The Content King</h2>
      <p>WordPress powers over 40% of the web for good reason. It excels at content management and offers an extensive ecosystem of themes and plugins.</p>
      
      <h3>Choose WordPress when:</h3>
      <ul>
        <li>You need a blog or content-heavy website</li>
        <li>Non-technical users will manage content</li>
        <li>You need quick time-to-market</li>
        <li>SEO is a top priority (with plugins like Yoast)</li>
        <li>Budget is limited for development</li>
      </ul>
      
      <h2>Next.js: The Developer's Choice</h2>
      <p>Next.js is a React framework that offers excellent performance, SEO, and developer experience. It's ideal for custom web applications.</p>
      
      <h3>Choose Next.js when:</h3>
      <ul>
        <li>You're building a custom web application</li>
        <li>Performance is critical</li>
        <li>You have React developers on your team</li>
        <li>You need advanced features like ISR or API routes</li>
        <li>You want full control over the codebase</li>
      </ul>
      
      <h2>The Hybrid Approach</h2>
      <p>Consider using WordPress as a headless CMS with Next.js as the frontend. This gives you the best of both worlds: easy content management and excellent performance.</p>
      
      <h2>Conclusion</h2>
      <p>There's no one-size-fits-all answer. Evaluate your project requirements, team skills, and budget to make the right choice.</p>
    `,
    image: '/placeholder.svg',
    category: 'Comparison',
    date: '2024-01-10',
    readTime: '6 min read',
    author: 'Trishan'
  },
  {
    id: '3',
    slug: 'payment-gateway-integration-guide',
    title: 'Payment Gateway Integration Guide',
    excerpt: 'Step-by-step guide to integrating payment gateways like Stripe and PayPal into your web applications.',
    content: `
      <p>Integrating payments into your web application doesn't have to be complicated. This guide covers the essentials of adding Stripe and other payment providers to your projects.</p>
      
      <h2>Choosing a Payment Provider</h2>
      <p>The two most popular options are Stripe and PayPal. Stripe is developer-friendly with excellent documentation, while PayPal offers widespread consumer trust.</p>
      
      <h2>Stripe Integration Basics</h2>
      <p>Stripe provides a comprehensive SDK and excellent React components. Here's a high-level overview:</p>
      
      <h3>1. Set Up Your Account</h3>
      <p>Create a Stripe account and obtain your API keys. Use test mode during development.</p>
      
      <h3>2. Install Dependencies</h3>
      <pre><code>npm install @stripe/stripe-js @stripe/react-stripe-js</code></pre>
      
      <h3>3. Configure the Provider</h3>
      <p>Wrap your payment components with the Stripe provider and pass your publishable key.</p>
      
      <h3>4. Create Payment Intent</h3>
      <p>Use your backend to create a payment intent and pass the client secret to your frontend.</p>
      
      <h2>Security Best Practices</h2>
      <ul>
        <li>Never expose secret keys in frontend code</li>
        <li>Always validate payments on the server</li>
        <li>Use webhooks to handle payment events</li>
        <li>Implement proper error handling</li>
      </ul>
      
      <h2>Testing</h2>
      <p>Both Stripe and PayPal provide test card numbers and sandbox environments. Always test thoroughly before going live.</p>
      
      <h2>Conclusion</h2>
      <p>Payment integration requires attention to security and user experience. Start with a simple implementation and iterate based on your needs.</p>
    `,
    image: '/placeholder.svg',
    category: 'Tutorial',
    date: '2024-01-05',
    readTime: '10 min read',
    author: 'Trishan'
  },
  {
    id: '4',
    slug: 'tailwind-css-best-practices',
    title: 'Tailwind CSS Best Practices for 2024',
    excerpt: 'Master Tailwind CSS with these essential best practices and tips for cleaner, more maintainable code.',
    content: `
      <p>Tailwind CSS has revolutionized how we style web applications. Here are the best practices to get the most out of this utility-first framework in 2024.</p>
      
      <h2>Component Extraction</h2>
      <p>When you find yourself repeating the same utility combinations, extract them into reusable components rather than using @apply excessively.</p>
      
      <h2>Design System Integration</h2>
      <p>Customize your tailwind.config.js to match your design system. Define colors, spacing, and typography that align with your brand.</p>
      
      <h3>Example Configuration:</h3>
      <pre><code>module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#faf5ff',
          500: '#8b5cf6',
          900: '#4c1d95',
        }
      }
    }
  }
}</code></pre>
      
      <h2>Responsive Design</h2>
      <p>Use Tailwind's responsive prefixes consistently. Start mobile-first and add larger breakpoints as needed.</p>
      
      <h2>Dark Mode</h2>
      <p>Implement dark mode using Tailwind's dark: variant. Define your color scheme to work well in both modes.</p>
      
      <h2>Performance</h2>
      <p>Tailwind's JIT mode and PurgeCSS ensure tiny production bundles. Make sure your content configuration includes all template files.</p>
      
      <h2>Conclusion</h2>
      <p>Tailwind CSS is a powerful tool when used correctly. Follow these practices to build beautiful, maintainable interfaces.</p>
    `,
    image: '/placeholder.svg',
    category: 'Development',
    date: '2024-01-01',
    readTime: '5 min read',
    author: 'Trishan'
  }
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit: number = 3): Post[] {
  return posts
    .filter(post => post.slug !== currentSlug)
    .slice(0, limit);
}

export function getCategories(): string[] {
  return [...new Set(posts.map(post => post.category))];
}
