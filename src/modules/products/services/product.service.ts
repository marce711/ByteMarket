import { productCatalog } from '@/modules/data/db';
import type { Product } from '../models/product.model';

export const productService = {
  getAll: (): Product[] => productCatalog,
  getCategories: () => ['Todos', ...Array.from(new Set(productCatalog.map((product) => product.category)))]
};
