import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg"
        alt="Figuras artesanales de cerámica Tierra Viva"
        fill
        className="object-cover object-center"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-tierra-900/60" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
        <p className="text-tierra-200 text-sm font-medium tracking-widest uppercase mb-4">
          Cerámica artesanal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6">
          Figuras hechas a mano,<br />con alma propia
        </h1>
        <p className="text-tierra-100 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto">
          Cada figura nace de la arcilla y las manos. Creamos piezas únicas que conectan con lo ancestral y lo cotidiano.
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
