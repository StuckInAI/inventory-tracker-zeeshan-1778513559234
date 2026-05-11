import { PackageSearch } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { isSupabaseConfigured } from '@/lib/supabase';
import ProductCard from '@/components/ui/ProductCard';
import styles from '@/pages/ListingsPage.module.css';

export default function ListingsPage() {
  const { products, loading, error } = useProducts();

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Product Listings</h1>
          <p className={styles.subtitle}>
            {isSupabaseConfigured
              ? `${products.length} product${products.length !== 1 ? 's' : ''} available`
              : 'Showing demo products — connect Supabase for live data'}
          </p>
        </div>
      </div>

      {error && (
        <div className={styles.errorBanner}>
          Could not load from database — showing demo data. ({error})
        </div>
      )}

      {loading ? (
        <div className={styles.loadingGrid}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>
          <PackageSearch size={48} color="var(--color-text-muted)" />
          <h3>No products yet</h3>
          <p>Go to the Admin panel to add your first product.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
