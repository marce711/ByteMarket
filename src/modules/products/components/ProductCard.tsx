'use client';
import type { Product } from '../models/product.model';
import { useCart } from '../hooks/useCart';
export function ProductCard({ product }: { product: Product }) { const { add } = useCart(); return <article className="product-card"><div className={`product-image ${product.accent}`}>{product.badge && <span className="badge">{product.badge}</span>}<img src={product.image} alt={product.name} /></div><div className="product-info"><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="specs">{product.specs}</p><div className="card-bottom"><strong>${product.price.toFixed(2)}</strong><button onClick={() => add(product)}>Agregar +</button></div></div></article>; }
