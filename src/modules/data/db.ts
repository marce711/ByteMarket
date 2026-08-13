import type { Product } from '@/modules/products/models/product.model';

export const productCatalog: Product[] = [
  { id: 1, name: 'NVIDIA GeForce RTX 4070', category: 'Componentes', price: 599.99, specs: '12GB GDDR6X · DLSS 3', image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85', accent: 'purple', badge: 'Más vendido' },
  { id: 2, name: 'AMD Ryzen 7 7800X3D', category: 'Componentes', price: 389.99, specs: '8 núcleos · 4.2 GHz', image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=900&q=85', accent: 'orange' },
  { id: 3, name: 'Keychron Q1 Pro', category: 'Periféricos', price: 214, specs: 'Mecánico · Wireless · RGB', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85', accent: 'blue', badge: 'Nuevo' },
  { id: 4, name: 'LG UltraGear 27GR95QE', category: 'Monitores', price: 799.99, specs: '27″ OLED · 240Hz · 0.03ms', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85', accent: 'green' },
  { id: 5, name: 'Samsung 990 PRO 2TB', category: 'Almacenamiento', price: 179.99, specs: 'NVMe M.2 · 7,450 MB/s', image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=85', accent: 'pink' },
  { id: 6, name: 'Logitech G Pro X Superlight', category: 'Periféricos', price: 159.99, specs: '63g · LIGHTSPEED · HERO 25K', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85', accent: 'yellow', badge: 'Oferta' }
];
