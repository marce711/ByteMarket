export type ProductCategory = 'Componentes' | 'Periféricos' | 'Monitores' | 'Almacenamiento';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  specs: string;
  image: string;
  accent: string;
  badge?: string;
}

export interface CartItem extends Product { quantity: number; }
