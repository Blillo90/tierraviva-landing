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
          <Link href="/" className="flex items-center gap-3 group">
            <svg width="42" height="42" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="17" cy="17" r="17" fill="#7d4e20" className="group-hover:fill-tierra-600 transition-colors duration-200" />
              <circle cx="17" cy="10" r="4.5" fill="#f5e6d3" />
              <circle cx="13.5" cy="7" r="1.3" fill="#6b7c5c" />
              <circle cx="17" cy="5.5" r="1.3" fill="#6b7c5c" />
              <circle cx="20.5" cy="7" r="1.3" fill="#6b7c5c" />
              <ellipse cx="17" cy="23" rx="6.5" ry="8" fill="#f5e6d3" />
              <line x1="17" y1="20" x2="17" y2="26" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
              <line x1="17" y1="22" x2="14.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
              <line x1="17" y1="22" x2="19.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-tierra-400 uppercase">Tierra</span>
              <span className="font-serif text-xl font-bold text-tierra-700 leading-none -mt-px">Viva</span>
            </div>
          </Link>

          <nav className="hidden sm:flex items-center gap-8">
            <Link href="/tienda" className="text-sm text-tierra-600 hover:text-tierra-700 transition-colors">
              Tienda
            </Link>
            <Link href="/blog" className="text-sm text-tierra-600 hover:text-tierra-700 transition-colors">
              Blog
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
