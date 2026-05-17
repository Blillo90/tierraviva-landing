'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const image = product.images?.[0] ?? null;
  const slug = product.id;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image,
    });
  };

  return (
    <Link
      href={`/tienda/${slug}`}
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-tierra-50">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-tierra-300">
            <span className="text-4xl">🏺</span>
          </div>
        )}

        {product.category && (
          <span className="absolute top-3 left-3 bg-musgo text-white text-xs px-2.5 py-1 rounded-full font-medium">
            {product.category}
          </span>
        )}

        {(product.discount ?? 0) > 0 ? (
          <span className="absolute top-3 right-3 bg-arcilla text-white text-xs px-2.5 py-1 rounded-full font-semibold">
            -{product.discount}%
          </span>
        ) : product.stock <= 2 && product.stock > 0 ? (
          <span className="absolute top-3 right-3 bg-arcilla text-white text-xs px-2.5 py-1 rounded-full font-medium">
            Último en stock
          </span>
        ) : null}

        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 bg-tierra-600 text-white p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-tierra-700 shadow-md"
          aria-label={`Añadir ${product.name} al carrito`}
        >
          <ShoppingBag size={16} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-serif text-tierra-700 font-medium leading-snug">{product.name}</h3>
        {(product.discount ?? 0) > 0 ? (
          <div className="flex items-baseline gap-2">
            <p className="text-tierra-500 font-semibold">
              {(product.price * (1 - (product.discount ?? 0) / 100)).toFixed(2)} €
            </p>
            <p className="text-tierra-300 text-xs line-through">{product.price.toFixed(2)} €</p>
          </div>
        ) : (
          <p className="text-tierra-500 font-semibold">{product.price.toFixed(2)} €</p>
        )}
      </div>
    </Link>
  );
}
