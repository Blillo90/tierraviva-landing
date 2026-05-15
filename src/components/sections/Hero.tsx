import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-tierra-700/50" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        <p className="text-tierra-200 text-sm font-medium tracking-widest uppercase mb-4">
          Cerámica artesanal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
          Cerámica hecha a mano,<br />pensada para vivir
        </h1>
        <p className="text-tierra-100 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          Cada pieza nace del barro y las manos. Creamos objetos únicos que llenan tu hogar de calidez y autenticidad.
        </p>
        <Link href="/tienda">
          <Button size="lg" variant="primary">
            Ver colección
          </Button>
        </Link>
      </div>
    </section>
  );
}
