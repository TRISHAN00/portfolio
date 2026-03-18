import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ExternalLink, Download } from 'lucide-react';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const isFree = product.price === 0;

  return (
    <Card className="group overflow-hidden hover-lift">
      <Link to={`/shop/${product.slug}`}>
        <div className="aspect-video overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <CardContent className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          {product.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <Link to={`/shop/${product.slug}`}>
          <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors hover:text-accent">
            {product.title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t px-5 py-4">
        <div className="text-lg font-bold text-foreground">
          {isFree ? (
            <span className="text-accent">Free</span>
          ) : (
            <span>${product.price}</span>
          )}
        </div>
        <Button
          asChild
          variant={isFree ? 'outline' : 'default'}
          size="sm"
          className="gap-2"
        >
          <a
            href={product.purchaseUrl}
            target={isFree ? undefined : '_blank'}
            rel={isFree ? undefined : 'noopener noreferrer'}
          >
            {isFree ? (
              <>
                <Download className="h-4 w-4" />
                Download
              </>
            ) : (
              <>
                <ExternalLink className="h-4 w-4" />
                Buy Now
              </>
            )}
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
