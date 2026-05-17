import type { Metadata } from 'next';
import Image from 'next/image';
import JsonLd from '@/components/seo/JsonLd';
import { organizationSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Sobre nosotros',
  description:
    'Conoce la historia detrás de Tierra Viva Cerámica, nuestro proceso artesanal y los valores que guían cada pieza hecha a mano en arcilla natural.',
  keywords: [
    'sobre Tierra Viva Cerámica',
    'taller cerámica artesanal',
    'historia cerámica',
    'proceso artesanal',
    'cerámica española',
    'artesanos cerámica',
    'arcilla natural',
  ],
  alternates: {
    canonical: '/sobre-nosotros',
  },
};

export default function SobreNosotrosPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <JsonLd schemas={[organizationSchema()]} />
      <div className="mb-12">
        <p className="text-musgo text-sm font-medium tracking-widest uppercase mb-3">Nuestra historia</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-tierra-700 mb-6 leading-tight">
          Cerámica con alma,<br />hecha con propósito
        </h1>
        <p className="text-tierra-600 text-lg leading-relaxed">
          Tierra Viva Cerámica es un taller artesanal donde la arcilla cobra vida entre las manos. Nacimos de la pasión por los oficios tradicionales y el deseo de crear objetos cotidianos que también sean bellos.
        </p>
      </div>

      <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden mb-12 shadow-md">
        <Image
          src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg"
          alt="Figuras de cerámica artesanal — Guerreras del Barro por Tierra Viva Cerámica"
          fill
          className="object-cover object-center"
          sizes="(max-width: 896px) 100vw, 896px"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12">
        <div>
          <h2 className="font-serif text-2xl text-tierra-700 mb-3">El proceso</h2>
          <p className="text-tierra-600 leading-relaxed">
            Cada pieza comienza con arcilla natural que preparamos y amasamos a mano. Modelamos a torno o con técnicas de construcción manual, dejamos secar lentamente, bizcochamos en el horno y finalmente aplicamos esmaltes que preparamos en el propio taller. El resultado es siempre único.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-2xl text-tierra-700 mb-3">Nuestros valores</h2>
          <ul className="text-tierra-600 space-y-2 leading-relaxed">
            <li>→ Lo artesanal por encima de lo industrial</li>
            <li>→ Materiales naturales y sostenibles</li>
            <li>→ Cada pieza es irrepetible</li>
            <li>→ Transparencia en el proceso</li>
            <li>→ Conexión entre creador y usuario</li>
          </ul>
        </div>
      </div>

      <div className="bg-tierra-50 rounded-2xl p-8 text-center">
        <h2 className="font-serif text-2xl text-tierra-700 mb-3">Visita nuestro Instagram</h2>
        <p className="text-tierra-500 mb-5">Sigue el día a día del taller, los procesos y las piezas nuevas.</p>
        <a
          href="https://www.instagram.com/tierravivaceramica/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-tierra-600 text-white px-6 py-3 rounded-lg hover:bg-tierra-700 transition-colors font-medium"
        >
          @tierravivaceramica
        </a>
      </div>
    </div>
  );
}
