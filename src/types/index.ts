export type Product = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  price: number | null;
  category: string | null;
  created_at: string;
  updated_at: string;
};

export type ProductFormData = {
  title: string;
  description: string;
  image_url: string;
  price: string;
  category: string;
};

export type AuthUser = {
  id: string;
  email: string;
};

export type AppView = 'listings' | 'detail' | 'admin' | 'login';
