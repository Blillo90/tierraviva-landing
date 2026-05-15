'use client';

import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button';
import { useState } from 'react';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (data.url) {
        clearCart();
        window.location.href = data.url;
      }
    } catch {
      alert('Error al iniciar el pago. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-crema shadow-2xl z-50 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Carrito de compra"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-tierra-100">
          <h2 className="font-serif text-lg text-tierra-700 font-semibold">Tu carrito</h2>
          <button onClick={onClose} className="text-tierra-500 hover:text-tierra-700" aria-label="Cerrar carrito">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-tierra-400 gap-3">
              <ShoppingBag size={40} strokeWidth={1.5} />
              <p className="text-sm">Tu carrito está vacío</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3 bg-white rounded-xl p-3 shadow-sm">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-tierra-50 shrink-0">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  ) : (
                    <span className="flex items-center justify-center w-full h-full text-2xl">🏺</span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-tierra-700 truncate">{item.name}</p>
                  <p className="text-sm text-tierra-500">{item.price.toFixed(2)} €</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded-full border border-tierra-200 flex items-center justify-center hover:bg-tierra-100"
                      aria-label="Reducir cantidad"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-medium text-tierra-700 w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded-full border border-tierra-200 flex items-center justify-center hover:bg-tierra-100"
                      aria-label="Aumentar cantidad"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-tierra-300 hover:text-arcilla transition-colors"
                    aria-label="Eliminar producto"
                  >
                    <X size={14} />
                  </button>
                  <p className="text-sm font-semibold text-tierra-700">
                    {(item.price * item.quantity).toFixed(2)} €
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-tierra-100 px-5 py-4 space-y-3">
            <div className="flex justify-between text-tierra-700">
              <span className="font-medium">Total</span>
              <span className="font-bold text-lg">{total.toFixed(2)} €</span>
            </div>
            <Button
              onClick={handleCheckout}
              disabled={loading}
              size="lg"
              className="w-full"
            >
              {loading ? 'Redirigiendo...' : 'Finalizar compra'}
            </Button>
          </div>
        )}
      </aside>
    </>
  );
}
