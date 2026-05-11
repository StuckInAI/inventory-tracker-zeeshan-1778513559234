import { Link } from 'react-router-dom';
import { Tag, DollarSign } from 'lucide-react';
import type { Product } from '@/types';
import styles from '@/components/ui/ProductCard.module.css';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.title}
            className={styles.image}
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=No+Image';
            }}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <Tag size={32} color="var(--color-text-muted)" />
          </div>
        )}
      </div>

      <div className={styles.body}>
        {product.category && (
          <span className={styles.category}>{product.category}</span>
        )}
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.description}>{product.description}</p>

        {product.price !== null && (
          <div className={styles.price}>
            <DollarSign size={14} />
            <span>{product.price.toFixed(2)}</span>
          </div>
        )}
      </div>
    </Link>
  );
}
