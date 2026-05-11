import { useState } from 'react';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Button from '@/components/ui/Button';
import type { Product, ProductFormData } from '@/types';
import styles from '@/components/admin/ProductForm.module.css';

type ProductFormProps = {
  initial?: Product;
  onSubmit: (data: ProductFormData) => Promise<string | null>;
  onCancel: () => void;
};

const EMPTY_FORM: ProductFormData = {
  title: '',
  description: '',
  image_url: '',
  price: '',
  category: '',
};

export default function ProductForm({ initial, onSubmit, onCancel }: ProductFormProps) {
  const [form, setForm] = useState<ProductFormData>(
    initial
      ? {
          title: initial.title,
          description: initial.description,
          image_url: initial.image_url,
          price: initial.price !== null ? String(initial.price) : '',
          category: initial.category ?? '',
        }
      : EMPTY_FORM
  );
  const [errors, setErrors] = useState<Partial<ProductFormData>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof ProductFormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSubmitError(null);
    const err = await onSubmit(form);
    if (err) {
      setSubmitError(err);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <FormField label="Title" required error={errors.title}>
        <Input
          value={form.title}
          onChange={handleChange('title')}
          placeholder="Product title"
        />
      </FormField>

      <FormField label="Description" required error={errors.description}>
        <Textarea
          value={form.description}
          onChange={handleChange('description')}
          placeholder="Product description"
          rows={4}
        />
      </FormField>

      <FormField label="Image URL" error={errors.image_url}>
        <Input
          value={form.image_url}
          onChange={handleChange('image_url')}
          placeholder="https://example.com/image.jpg"
          type="url"
        />
      </FormField>

      {form.image_url && (
        <div className={styles.imagePreview}>
          <img
            src={form.image_url}
            alt="Preview"
            onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      <div className={styles.row}>
        <FormField label="Price" error={errors.price}>
          <Input
            value={form.price}
            onChange={handleChange('price')}
            placeholder="0.00"
            type="number"
          />
        </FormField>

        <FormField label="Category" error={errors.category}>
          <Input
            value={form.category}
            onChange={handleChange('category')}
            placeholder="e.g. Electronics"
          />
        </FormField>
      </div>

      {submitError && (
        <div className={styles.submitError}>{submitError}</div>
      )}

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {initial ? 'Update Product' : 'Create Product'}
        </Button>
      </div>
    </form>
  );
}
