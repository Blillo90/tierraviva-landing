import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pedido confirmado — Tierra Viva Cerámica',
};

interface Props {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function SuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
      <div className="text-6xl mb-6">🏺</div>
      <h1 className="font-serif text-4xl text-tierra-700 mb-4">¡Gracias por tu pedido!</h1>
      <p className="text-tierra-600 text-lg leading-relaxed mb-3">
        Tu compra ha sido confirmada. Recibirás un email con los detalles y el seguimiento del envío en breve.
      </p>
      {session_id && (
        <p className="text-tierra-400 text-sm mb-8">Referencia: {session_id.slice(-12)}</p>
      )}
      <p className="text-tierra-600 mb-10">
        Cada pieza es preparada con cuidado antes de enviarse. Gracias por apoyar la cerámica artesanal.
      </p>
      <Link
        href="/tienda"
        className="inline-flex items-center gap-2 bg-tierra-600 text-white px-8 py-3 rounded-lg hover:bg-tierra-700 transition-colors font-medium"
      >
        Seguir explorando →
      </Link>
    </div>
  );
}
