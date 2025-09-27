export type UserProfile = {
  uid: string;
  email: string;
  name?: string;
  address?: string;
  createdAt: number;
};

export type Product = {
  id?: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  createdAt: number;
  updatedAt: number;
};

export type CartItem = {
  product: Product;
  qty: number;
};

export type Order = {
  id?: string;
  userId: string;
  items: { productId: string; title: string; price: number; qty: number }[];
  total: number;
  createdAt: number;
};
