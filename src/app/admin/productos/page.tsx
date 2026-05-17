'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import type { Product } from '@/types';

export default function ProductosPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/products');
    if (res.ok) {
      const data = await res.json();
      setProducts(data);
    }
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const toggleActive = async (product: Product) => {
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !product.active }),
    });
    if (res.ok) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, active: !product.active } : p))
      );
      showToast(
        product.active ? 'Producto desactivado' : 'Producto activado',
        'success'
      );
    } else {
      showToast('Error al cambiar el estado', 'error');
    }
  };

  const deleteProduct = async (product: Product) => {
    if (!confirm(`¿Eliminar "${product.name}"? Esta acción no se puede deshacer.`)) return;

    const res = await fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      showToast('Producto eliminado', 'success');
    } else {
      showToast('Error al eliminar el producto', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-tierra-700">Productos</h1>
          <p className="text-tierra-400 text-sm mt-0.5">
            {products.length} producto{products.length !== 1 ? 's' : ''} en total
          </p>
        </div>
        <Link
          href="/admin/productos/nuevo"
          className="flex items-center gap-2 bg-tierra-600 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-tierra-700 transition-colors"
        >
          <Plus size={15} />
          Nuevo producto
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-tierra-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 text-tierra-400 text-sm">
            No hay productos.{' '}
            <Link href="/admin/productos/nuevo" className="text-tierra-600 underline">
              Crear el primero
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-tierra-400 border-b border-tierra-100">
                  <th className="text-left px-6 py-3 font-medium">Producto</th>
                  <th className="text-right px-4 py-3 font-medium">Precio</th>
                  <th className="text-right px-4 py-3 font-medium hidden sm:table-cell">Dto</th>
                  <th className="text-right px-4 py-3 font-medium hidden md:table-cell">Stock</th>
                  <th className="text-center px-4 py-3 font-medium">Estado</th>
                  <th className="text-right px-6 py-3 font-medium">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tierra-50">
                {products.map((product) => {
                  const image = product.images?.[0] ?? null;
                  return (
                    <tr key={product.id} className="hover:bg-tierra-50/40 transition-colors">
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-tierra-50 shrink-0">
                            {image ? (
                              <Image
                                src={image}
                                alt={product.name}
                                width={40}
                                height={40}
                                className="object-cover w-full h-full"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-lg">
                                🏺
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-tierra-700 leading-snug">{product.name}</p>
                            {product.category && (
                              <p className="text-xs text-tierra-400">{product.category}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-tierra-600 font-medium whitespace-nowrap">
                        {product.price.toFixed(2)} €
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        {(product.discount ?? 0) > 0 ? (
                          <span className="text-arcilla font-medium">-{product.discount}%</span>
                        ) : (
                          <span className="text-tierra-300">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right text-tierra-400 hidden md:table-cell">
                        {product.stock}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            product.active
                              ? 'bg-green-100 text-green-700'
                              : 'bg-tierra-100 text-tierra-500'
                          }`}
                        >
                          {product.active ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => toggleActive(product)}
                            title={product.active ? 'Desactivar' : 'Activar'}
                            className="p-1.5 rounded-lg text-tierra-400 hover:text-tierra-600 hover:bg-tierra-100 transition-colors"
                          >
                            {product.active ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                          <Link
                            href={`/admin/productos/${product.id}/editar`}
                            title="Editar"
                            className="p-1.5 rounded-lg text-tierra-400 hover:text-tierra-600 hover:bg-tierra-100 transition-colors"
                          >
                            <Pencil size={15} />
                          </Link>
                          <button
                            onClick={() => deleteProduct(product)}
                            title="Eliminar"
                            className="p-1.5 rounded-lg text-tierra-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
