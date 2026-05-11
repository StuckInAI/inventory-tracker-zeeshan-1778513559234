import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Product, ProductFormData } from '@/types';

const DEMO_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and foldable design. Perfect for travel and work.',
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop',
    price: 299.99,
    category: 'Electronics',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Ergonomic Office Chair',
    description: 'Fully adjustable ergonomic chair with lumbar support, breathable mesh back, and armrests. Designed for all-day comfort.',
    image_url: 'https://images.unsplash.com/photo-1596162954151-cdcb4c0f70a8?w=600&auto=format&fit=crop',
    price: 549.00,
    category: 'Furniture',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Stainless Steel Water Bottle',
    description: 'Double-walled vacuum insulated bottle that keeps beverages cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly.',
    image_url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop',
    price: 34.95,
    category: 'Accessories',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Mechanical Keyboard',
    description: 'Compact TKL mechanical keyboard with Cherry MX switches, RGB backlighting, and aluminium frame. Built for performance typists.',
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop',
    price: 149.99,
    category: 'Electronics',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic mugs in earthy tones. Microwave and dishwasher safe. Each mug holds 12oz.',
    image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&auto=format&fit=crop',
    price: 44.00,
    category: 'Kitchen',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Portable Bluetooth Speaker',
    description: '360-degree surround sound speaker with 20W output, IPX7 waterproof rating, and 15-hour playtime. Pairs instantly via Bluetooth 5.0.',
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop',
    price: 89.99,
    category: 'Electronics',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (!isSupabaseConfigured || !supabase) {
      setProducts(DEMO_PRODUCTS);
      setLoading(false);
      return;
    }

    const { data, error: fetchError } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setProducts(DEMO_PRODUCTS);
    } else {
      setProducts(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (formData: ProductFormData): Promise<string | null> => {
    if (!isSupabaseConfigured || !supabase) return 'Supabase is not configured.';
    const { error: insertError } = await supabase.from('products').insert([
      {
        title: formData.title,
        description: formData.description,
        image_url: formData.image_url,
        price: formData.price ? parseFloat(formData.price) : null,
        category: formData.category || null,
      },
    ]);
    if (insertError) return insertError.message;
    await fetchProducts();
    return null;
  };

  const updateProduct = async (id: string, formData: ProductFormData): Promise<string | null> => {
    if (!isSupabaseConfigured || !supabase) return 'Supabase is not configured.';
    const { error: updateError } = await supabase
      .from('products')
      .update({
        title: formData.title,
        description: formData.description,
        image_url: formData.image_url,
        price: formData.price ? parseFloat(formData.price) : null,
        category: formData.category || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id);
    if (updateError) return updateError.message;
    await fetchProducts();
    return null;
  };

  const deleteProduct = async (id: string): Promise<string | null> => {
    if (!isSupabaseConfigured || !supabase) return 'Supabase is not configured.';
    const { error: deleteError } = await supabase.from('products').delete().eq('id', id);
    if (deleteError) return deleteError.message;
    await fetchProducts();
    return null;
  };

  return { products, loading, error, fetchProducts, createProduct, updateProduct, deleteProduct };
}
