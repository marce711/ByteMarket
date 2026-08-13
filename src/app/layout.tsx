import './globals.css';
import { CartProvider } from '@/modules/products/hooks/useCart';
export const metadata = { title: 'ByteMarket', description: 'Hardware y componentes de computadora' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body><CartProvider>{children}</CartProvider></body></html>; }
