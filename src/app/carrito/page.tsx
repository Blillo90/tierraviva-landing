'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import { X, Minus, Plus } from 'lucide-react';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { useState } from 'react';

export default function CarritoPage() {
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
      alert('Error al iniciar el pago.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <p className="text-tierra-400 text-lg mb-6">Tu carrito está vacío.</p>
        <Link href="/tienda">
          <Button>Ir a la tienda</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h1 className="font-serif text-3xl text-tierra-700 mb-10">Tu carrito</h1>

      <div className="space-y-4 mb-10">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 bg-white rounded-2xl p-4 shadow-sm">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-tierra-50 shrink-0">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              ) : (
                <span className="flex items-center justify-center w-full h-full text-3xl">🏺</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-medium text-tierra-700">{item.name}</p>
              <p className="text-tierra-500 text-sm">{item.price.toFixed(2)} € / unidad</p>
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-7 h-7 rounded-full border border-tierra-200 flex items-center justify-center hover:bg-tierra-100"
                  aria-label="Reducir"
                >
                  <Minus size={13} />
                </button>
                <span className="font-medium text-tierra-700">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-7 h-7 rounded-full border border-tierra-200 flex items-center justify-center hover:bg-tierra-100"
                  aria-label="Aumentar"
                >
                  <Plus size={13} />
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end justify-between shrink-0">
              <button onClick={() => removeItem(item.id)} className="text-tierra-300 hover:text-arcilla" aria-label="Eliminar">
                <X size={16} />
              </button>
              <p className="font-semibold text-tierra-700">{(item.price * item.quantity).toFixed(2)} €</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between text-tierra-700 text-lg">
          <span className="font-medium">Total</span>
          <span className="font-bold">{total.toFixed(2)} €</span>
        </div>
        <Button size="lg" onClick={handleCheckout} disabled={loading} className="w-full">
          {loading ? 'Redirigiendo a pago...' : 'Finalizar compra'}
        </Button>
        <Link href="/tienda" className="block text-center text-sm text-tierra-500 hover:text-tierra-700 transition-colors">
          Seguir comprando
        </Link>
      </div>
    </div>
  );
}
