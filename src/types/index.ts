export type Product = {
  id: number;
  name: string;
  price: number; // in smallest currency unit or use floats
  barcode: string;
  image?: string;
  category?: string;
  taxable?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
  discount?: number; // fixed discount per item
};

export type User = {
  id: string;
  name: string;
  role: 'cashier' | 'admin';
};
