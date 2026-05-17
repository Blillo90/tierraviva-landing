export const dynamic = 'force-dynamic';

import Link from 'next/link';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import { Package, Tag, ShoppingBag, Activity, Plus } from 'lucide-react';
import type { Product } from '@/types';

interface StatCard {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

async function getDashboardData() {
  const supabase = getSupabaseAdmin();

  const [
    { count: totalProducts },
    { count: activeProducts },
    { count: totalCategories },
    { count: totalOrders },
    { data: recentProducts },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('active', true),
    supabase.from('categories').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase
      .from('products')
      .select('id, name, price, stock, active, category, discount, created_at')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  return {
    totalProducts: totalProducts ?? 0,
    activeProducts: activeProducts ?? 0,
    totalCategories: totalCategories ?? 0,
    totalOrders: totalOrders ?? 0,
    recentProducts: (recentProducts ?? []) as Partial<Product>[],
  };
}

export default async function AdminDashboard() {
  const { totalProducts, activeProducts, totalCategories, totalOrders, recentProducts } =
    await getDashboardData();

  const stats: StatCard[] = [
    {
      label: 'Total productos',
      value: totalProducts,
      icon: <Package size={20} />,
      color: 'bg-tierra-100 text-tierra-600',
    },
    {
      label: 'Productos activos',
      value: activeProducts,
      icon: <Activity size={20} />,
      color: 'bg-green-100 text-green-600',
    },
    {
      label: 'Categorías',
      value: totalCategories,
      icon: <Tag size={20} />,
      color: 'bg-musgo/10 text-musgo',
    },
    {
      label: 'Pedidos',
      value: totalOrders,
      icon: <ShoppingBag size={20} />,
      color: 'bg-arcilla/10 text-arcilla',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-tierra-700">Dashboard</h1>
          <p className="text-tierra-400 text-sm mt-0.5">Resumen del panel de administración</p>
        </div>
        <Link
          href="/admin/productos/nuevo"
          className="flex items-center gap-2 bg-tierra-600 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-tierra-700 transition-colors"
        >
          <Plus size={15} />
          Añadir producto
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-tierra-100 p-5 shadow-sm"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-tierra-700">{stat.value}</p>
            <p className="text-xs text-tierra-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent products */}
      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-tierra-50">
          <h2 className="font-semibold text-tierra-700 text-sm">Últimos productos</h2>
          <Link href="/admin/productos" className="text-xs text-tierra-500 hover:text-tierra-700 transition-colors">
            Ver todos →
          </Link>
        </div>

        {recentProducts.length === 0 ? (
          <div className="px-6 py-10 text-center text-tierra-400 text-sm">
            No hay productos aún.{' '}
            <Link href="/admin/productos/nuevo" className="text-tierra-600 underline">
              Crear el primero
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-tierra-400 border-b border-tierra-50">
                <th className="text-left px-6 py-3 font-medium">Nombre</th>
                <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Categoría</th>
                <th className="text-right px-4 py-3 font-medium">Precio</th>
                <th className="text-right px-4 py-3 font-medium hidden md:table-cell">Stock</th>
                <th className="text-right px-6 py-3 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-tierra-50">
              {recentProducts.map((product) => (
                <tr key={product.id} className="hover:bg-tierra-50/50 transition-colors">
                  <td className="px-6 py-3">
                    <Link
                      href={`/admin/productos/${product.id}/editar`}
                      className="font-medium text-tierra-700 hover:text-tierra-500 transition-colors"
                    >
                      {product.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-tierra-400 hidden sm:table-cell">
                    {product.category ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-right text-tierra-600 font-medium">
                    {product.price?.toFixed(2)} €
                  </td>
                  <td className="px-4 py-3 text-right text-tierra-400 hidden md:table-cell">
                    {product.stock}
                  </td>
                  <td className="px-6 py-3 text-right">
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
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
