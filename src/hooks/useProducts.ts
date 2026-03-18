import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  full_description: string | null;
  image: string | null;
  price: number;
  tags: string[];
  features: string[];
  demo_url: string | null;
  purchase_url: string;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setProducts(data || []);
      }
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  return { products, isLoading, error };
}

export function useProduct(slug: string | undefined) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setIsLoading(false);
      return;
    }

    const fetchProduct = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (error) {
        setError(error.message);
      } else {
        setProduct(data);
      }
      setIsLoading(false);
    };

    fetchProduct();
  }, [slug]);

  return { product, isLoading, error };
}

export function useRelatedProducts(currentSlug: string | undefined, limit: number = 3) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!currentSlug) {
      setIsLoading(false);
      return;
    }

    const fetchRelated = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .neq('slug', currentSlug)
        .limit(limit);

      setProducts(data || []);
      setIsLoading(false);
    };

    fetchRelated();
  }, [currentSlug, limit]);

  return { products, isLoading };
}
