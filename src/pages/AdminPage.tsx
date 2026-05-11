import { useState } from 'react';
import { Plus, Pencil, Trash2, AlertCircle, PackageSearch } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import { isSupabaseConfigured } from '@/lib/supabase';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import ProductForm from '@/components/admin/ProductForm';
import type { Product, ProductFormData } from '@/types';
import styles from '@/pages/AdminPage.module.css';

export default function AdminPage() {
  const { products, loading, createProduct, updateProduct, deleteProduct } = useProducts();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleCreate = async (data: ProductFormData): Promise<string | null> => {
    const err = await createProduct(data);
    if (!err) setShowCreateModal(false);
    return err;
  };

  const handleUpdate = async (data: ProductFormData): Promise<string | null> => {
    if (!editProduct) return 'No product selected';
    const err = await updateProduct(editProduct.id, data);
    if (!err) setEditProduct(null);
    return err;
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    setDeleteError(null);
    const err = await deleteProduct(deleteId);
    if (err) {
      setDeleteError(err);
    } else {
      setDeleteId(null);
    }
    setDeleteLoading(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Admin Panel</h1>
          <p className={styles.subtitle}>Manage your product listings</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus size={16} />
          Add Product
        </Button>
      </div>

      {!isSupabaseConfigured && (
        <div className={styles.warningBanner}>
          <AlertCircle size={16} />
          <span>
            <strong>Demo Mode:</strong> Connect Supabase to persist changes. Create, edit, and delete will not be saved.
          </span>
        </div>
      )}

      {loading ? (
        <div className={styles.loadingGrid}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.skeleton} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>
          <PackageSearch size={48} color="var(--color-text-muted)" />
          <h3>No products yet</h3>
          <p>Click "Add Product" to create your first listing.</p>
        </div>
      ) : (
        <div className={styles.table}>
          <div className={styles.tableHeader}>
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span className={styles.actionsHeader}>Actions</span>
          </div>
          {products.map(product => (
            <div key={product.id} className={styles.tableRow}>
              <div className={styles.productCell}>
                <div className={styles.productThumb}>
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.title}
                      onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : null}
                </div>
                <div>
                  <p className={styles.productTitle}>{product.title}</p>
                  <p className={styles.productDesc}>{product.description.substring(0, 80)}...</p>
                </div>
              </div>
              <span className={styles.categoryBadge}>{product.category ?? '—'}</span>
              <span className={styles.priceCell}>
                {product.price !== null ? `$${product.price.toFixed(2)}` : '—'}
              </span>
              <div className={styles.rowActions}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditProduct(product)}
                >
                  <Pencil size={14} />
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setDeleteId(product.id);
                    setDeleteError(null);
                  }}
                >
                  <Trash2 size={14} />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Add New Product"
      >
        <ProductForm
          onSubmit={handleCreate}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editProduct}
        onClose={() => setEditProduct(null)}
        title="Edit Product"
      >
        {editProduct && (
          <ProductForm
            initial={editProduct}
            onSubmit={handleUpdate}
            onCancel={() => setEditProduct(null)}
          />
        )}
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Product"
      >
        <div className={styles.deleteConfirm}>
          <p>Are you sure you want to delete this product? This action cannot be undone.</p>
          {deleteError && (
            <div className={styles.deleteError}>{deleteError}</div>
          )}
          <div className={styles.deleteActions}>
            <Button variant="secondary" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button variant="danger" loading={deleteLoading} onClick={handleDeleteConfirm}>
              <Trash2 size={14} />
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
