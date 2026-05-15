'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import CartDrawer from '@/components/ui/CartDrawer';

export default function Navbar() {
  const { items } = useCart();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <>
      <header className="sticky top-0 z-40 bg-crema/95 backdrop-blur border-b border-tierra-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-semibold text-tierra-700 tracking-wide">
            Tierra Viva
          </Link>

          <nav className="hidden sm:flex items-center gap-8">
            <Link href="/tienda" className="text-sm text-tierra-600 hover:text-tierra-700 transition-colors">
              Tienda
            </Link>
            <Link href="/sobre-nosotros" className="text-sm text-tierra-600 hover:text-tierra-700 transition-colors">
              Sobre nosotros
            </Link>
          </nav>

          <button
            onClick={() => setDrawerOpen(true)}
            className="relative p-2 text-tierra-600 hover:text-tierra-700 transition-colors"
            aria-label="Abrir carrito"
          >
            <ShoppingBag size={22} />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-arcilla text-white text-xs flex items-center justify-center font-medium">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
