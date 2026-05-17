import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { getSupabaseAdmin } from '@/lib/supabase/server';
import ProductForm from '@/components/admin/ProductForm';
import type { Product } from '@/types';

interface Props {
  params: Promise<{ id: string }>;
}

async function getProduct(id: string): Promise<Product | null> {
  const supabase = getSupabaseAdmin();
  const { data } = await supabase.from('products').select('*').eq('id', id).single();
  return data as Product | null;
}

export default async function EditarProductoPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/productos"
          className="inline-flex items-center gap-1 text-sm text-tierra-400 hover:text-tierra-600 transition-colors mb-4"
        >
          <ChevronLeft size={14} />
          Volver a productos
        </Link>
        <h1 className="font-serif text-2xl text-tierra-700">Editar producto</h1>
        <p className="text-tierra-400 text-sm mt-0.5 truncate max-w-md">{product.name}</p>
      </div>

      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm p-6">
        <ProductForm initialData={product} />
      </div>
    </div>
  );
}
