export interface Category {
  id: number;
  name: string;
  description?: string;
  parentCategoryId?: number;
  children?: Category[];
}

export interface Product {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  quantity: number;
  categoryId: number;
  createdAt: string;
  updatedAt?: string;
}
