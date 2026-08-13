import { Icon } from './Icon';
export function ProductCard({ product, onAdd }) {
  return <article className="product-card"><div className={`product-image ${product.accent}`}>{product.badge && <span className="badge">{product.badge}</span>}<img src={product.image} alt={product.name} /></div><div className="product-info"><p className="product-category">{product.category}</p><h3>{product.name}</h3><p className="specs">{product.specs}</p><div className="card-bottom"><strong>${product.price.toFixed(2)}</strong><button onClick={onAdd} aria-label={`Agregar ${product.name} al carrito`}>Agregar <Icon name="plus" size={16} /></button></div></div></article>;
}
