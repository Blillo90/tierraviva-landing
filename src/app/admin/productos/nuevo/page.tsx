import ProductForm from '@/components/admin/ProductForm';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function NuevoProductoPage() {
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
        <h1 className="font-serif text-2xl text-tierra-700">Nuevo producto</h1>
        <p className="text-tierra-400 text-sm mt-0.5">
          Rellena los datos para crear un nuevo producto en la tienda.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm p-6">
        <ProductForm />
      </div>
    </div>
  );
}
