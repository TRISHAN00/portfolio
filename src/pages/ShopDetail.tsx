import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContact from '@/components/FloatingContact';
import ProductCard from '@/components/ProductCard';
import ProtectedDownload from '@/components/ProtectedDownload';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useProduct, useRelatedProducts } from '@/hooks/useProducts';
import { ArrowLeft, Eye, Check } from 'lucide-react';

const ShopDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { product, isLoading, error } = useProduct(slug);
  const { products: relatedProducts } = useRelatedProducts(slug, 3);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 pt-32 text-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 pt-32 text-center">
          <h1 className="mb-4 text-2xl font-bold">Product Not Found</h1>
          <p className="mb-8 text-muted-foreground">
            The product you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/shop">Back to Shop</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const isFree = Number(product.price) === 0;

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Header />
      <main className="pt-20 md:pt-24">
        {/* Back Link */}
        <div className="container mx-auto px-4 py-6">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </div>

        {/* Product Details */}
        <section className="container mx-auto px-4 pb-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Product Image */}
            <div className="animate-fade-up">
              <div className="aspect-video overflow-hidden rounded-2xl bg-muted">
                <img
                  src={product.image || '/placeholder.svg'}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="animate-fade-up animation-delay-100">
              <div className="mb-4 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
                {product.title}
              </h1>

              <p className="mb-6 text-lg text-muted-foreground">
                {product.full_description || product.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-foreground">
                  {isFree ? (
                    <span className="text-accent">Free</span>
                  ) : (
                    `$${product.price}`
                  )}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mb-8 flex flex-wrap gap-4">
                <ProtectedDownload
                  purchaseUrl={product.purchase_url}
                  isFree={isFree}
                  size="lg"
                />
                {product.demo_url && (
                  <Button asChild variant="outline" size="lg" className="gap-2">
                    <a
                      href={product.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Eye className="h-5 w-5" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>

              {/* Features */}
              {product.features.length > 0 && (
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">
                    Features Included
                  </h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="container mx-auto px-4 pb-16">
            <h2 className="mb-8 text-2xl font-bold text-foreground">
              Related Templates
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard
                    product={{
                      id: relatedProduct.id,
                      slug: relatedProduct.slug,
                      title: relatedProduct.title,
                      description: relatedProduct.description,
                      fullDescription: relatedProduct.full_description || '',
                      image: relatedProduct.image || '/placeholder.svg',
                      price: Number(relatedProduct.price),
                      tags: relatedProduct.tags,
                      features: relatedProduct.features,
                      demoUrl: relatedProduct.demo_url || undefined,
                      purchaseUrl: relatedProduct.purchase_url,
                    }}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
};

export default ShopDetail;
