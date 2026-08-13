'use client';
import '../cart-aside.css';
import '../cart-button.css';
import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/modules/products/hooks/useCart';
import { CartAside } from '@/modules/products/components/CartAside';
export default function PublicLayout({ children }: { children: React.ReactNode }) { const { count } = useCart(); const [isCartOpen, setIsCartOpen] = useState(false); return <><header className="header shell"><Link className="brand" href="/"><span>B</span>ByteMarket</Link><nav><Link href="/#productos">Productos</Link><Link href="/#ofertas">Ofertas</Link></nav></header><button className="cart-link" onClick={() => setIsCartOpen(true)} aria-label="Abrir carrito">🛍 <b>{count}</b></button>{children}<footer className="shell">© 2026 ByteMarket · Tecnología para todos.</footer><CartAside open={isCartOpen} onClose={() => setIsCartOpen(false)} /></>; }
