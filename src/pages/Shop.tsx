import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/hooks/useProducts';

const Shop = () => {
  const [filter, setFilter] = useState<'all' | 'free' | 'paid'>('all');
  const { products, isLoading, error } = useProducts();

  const filteredProducts = products.filter((product) => {
    if (filter === 'free') return product.price === 0;
    if (filter === 'paid') return product.price > 0;
    return true;
  });

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Header />
      <main className="pt-20 md:pt-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 text-center">
          <h1 className="animate-fade-up text-4xl font-bold text-foreground md:text-5xl">
            Website Templates
          </h1>
          <p className="animate-fade-up animation-delay-100 mx-auto mt-4 max-w-2xl text-muted-foreground">
            Premium website templates built with React and Tailwind CSS. Download for
            free or purchase premium templates to kickstart your next project.
          </p>
        </section>

        {/* Filter Tabs */}
        <section className="container mx-auto px-4 pb-8">
          <div className="flex justify-center gap-2">
            {(['all', 'free', 'paid'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-full px-6 py-2 text-sm font-medium capitalize transition-all duration-200 ${
                  filter === tab
                    ? 'bg-foreground text-background'
                    : 'border border-border text-muted-foreground hover:border-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Products Grid */}
        <section className="container mx-auto px-4 pb-16">
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading products...</div>
          ) : error ? (
            <div className="text-center text-destructive">{error}</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center text-muted-foreground">
              No products found. Check back soon!
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard
                    product={{
                      id: product.id,
                      slug: product.slug,
                      title: product.title,
                      description: product.description,
                      fullDescription: product.full_description || '',
                      image: product.image || '/placeholder.svg',
                      price: Number(product.price),
                      tags: product.tags,
                      features: product.features,
                      demoUrl: product.demo_url || undefined,
                      purchaseUrl: product.purchase_url,
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default Shop;
