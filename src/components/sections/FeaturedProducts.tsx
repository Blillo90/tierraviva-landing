import { supabase } from '@/lib/supabase/client';
import ProductCard from '@/components/ui/ProductCard';
import Link from 'next/link';
import { Product } from '@/types';
import { MOCK_PRODUCTS } from '@/lib/mock-products';

async function getFeaturedProducts(): Promise<Product[]> {
  try {
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
      .limit(6);
    return data?.length ? data : MOCK_PRODUCTS;
  } catch {
    return MOCK_PRODUCTS;
  }
}

export default async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section className="py-20 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl sm:text-4xl text-tierra-700 mb-3">
          Piezas destacadas
        </h2>
        <p className="text-tierra-500 max-w-md mx-auto">
          Selección de nuestras creaciones más especiales, cada una única e irrepetible.
        </p>
      </div>

      {products.length === 0 ? (
        <p className="text-center text-tierra-400">Próximamente disponible.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <Link
          href="/tienda"
          className="inline-flex items-center gap-2 text-tierra-600 font-medium hover:text-tierra-700 transition-colors underline underline-offset-4"
        >
          Ver toda la colección →
        </Link>
      </div>
    </section>
  );
}
