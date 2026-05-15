'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button';
import { Product } from '@/types';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images?.[0] ?? null,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Button size="lg" onClick={handleAdd} className="w-full sm:w-auto">
      {added ? '¡Añadido al carrito!' : 'Añadir al carrito'}
    </Button>
  );
}
