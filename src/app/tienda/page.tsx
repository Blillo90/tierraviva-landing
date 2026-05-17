export const dynamic = 'force-dynamic';

import type { Metadata } from 'next';
import { supabase } from '@/lib/supabase/client';
import ProductCard from '@/components/ui/ProductCard';
import { Product } from '@/types';
import { MOCK_PRODUCTS } from '@/lib/mock-products';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import { itemListSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Colección de cerámica artesanal hecha a mano',
  description:
    'Explora nuestra colección de cerámica artesanal hecha a mano: figuras únicas de arcilla, diosas, sets tribales y encargos personalizados. Cada pieza es irrepetible.',
  keywords: [
    'tienda cerámica artesanal',
    'figuras de cerámica',
    'cerámica hecha a mano',
    'arcilla artesanal',
    'encargos cerámica',
    'figuras únicas',
    'decoración artesanal',
  ],
  alternates: {
    canonical: '/tienda',
  },
};

async function getProducts(category?: string): Promise<Product[]> {
  try {
    let query = supabase.from('products').select('*').eq('active', true).order('created_at', { ascending: false });
    if (category) query = query.eq('category', category);
    const { data } = await query;
    if (!data?.length) {
      return category
        ? MOCK_PRODUCTS.filter((p) => p.category === category)
        : MOCK_PRODUCTS;
    }
    return data;
  } catch {
    return category
      ? MOCK_PRODUCTS.filter((p) => p.category === category)
      : MOCK_PRODUCTS;
  }
}

async function getCategories(): Promise<string[]> {
  try {
    const { data } = await supabase.from('products').select('category').eq('active', true);
    if (!data?.length) {
      return [...new Set(MOCK_PRODUCTS.map((p) => p.category).filter(Boolean))] as string[];
    }
    const cats = [...new Set(data.map((r) => r.category).filter(Boolean))];
    return cats as string[];
  } catch {
    return [...new Set(MOCK_PRODUCTS.map((p) => p.category).filter(Boolean))] as string[];
  }
}

interface Props {
  searchParams: Promise<{ categoria?: string }>;
}

export default async function TiendaPage({ searchParams }: Props) {
  const { categoria } = await searchParams;
  const [products, categories] = await Promise.all([
    getProducts(categoria),
    getCategories(),
  ]);

  const BREADCRUMB_ITEMS = [
    { name: 'Inicio', url: '/' },
    { name: 'Tienda', url: '/tienda' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <JsonLd schemas={[itemListSchema(products)]} />
      <Breadcrumbs items={BREADCRUMB_ITEMS} />
      <div className="mb-10">
        <h1 className="font-serif text-4xl text-tierra-700 mb-2">Colección</h1>
        <p className="text-tierra-500">Piezas únicas hechas a mano en nuestro taller.</p>
      </div>

      {categories.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-8">
          <a
            href="/tienda"
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              !categoria
                ? 'bg-tierra-600 text-white border-tierra-600'
                : 'border-tierra-300 text-tierra-600 hover:bg-tierra-50'
            }`}
          >
            Todas
          </a>
          {categories.map((cat) => (
            <a
              key={cat}
              href={`/tienda?categoria=${encodeURIComponent(cat)}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                categoria === cat
                  ? 'bg-tierra-600 text-white border-tierra-600'
                  : 'border-tierra-300 text-tierra-600 hover:bg-tierra-50'
              }`}
            >
              {cat}
            </a>
          ))}
        </div>
      )}

      {products.length === 0 ? (
        <p className="text-tierra-400 text-center py-20">No hay productos disponibles en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
