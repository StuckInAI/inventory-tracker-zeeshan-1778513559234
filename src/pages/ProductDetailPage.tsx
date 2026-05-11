import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Tag, DollarSign, Calendar } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import styles from '@/pages/ProductDetailPage.module.css';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useProducts();

  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
      </div>
    );
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product not found</h2>
        <Link to="/" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to listings
        </Link>
      </div>
    );
  }

  const createdDate = new Date(product.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to listings
      </Link>

      <div className={styles.content}>
        <div className={styles.imageSection}>
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.title}
              className={styles.image}
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                (e.target as HTMLImageElement).src = 'https://placehold.co/800x500?text=No+Image';
              }}
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <Tag size={64} color="var(--color-text-muted)" />
            </div>
          )}
        </div>

        <div className={styles.info}>
          {product.category && (
            <span className={styles.category}>
              <Tag size={12} />
              {product.category}
            </span>
          )}

          <h1 className={styles.title}>{product.title}</h1>

          {product.price !== null && (
            <div className={styles.price}>
              <DollarSign size={20} />
              <span>{product.price.toFixed(2)}</span>
            </div>
          )}

          <p className={styles.description}>{product.description}</p>

          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <Calendar size={14} />
              Listed on {createdDate}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
