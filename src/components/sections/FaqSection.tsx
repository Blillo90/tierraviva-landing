'use client';

import { useState } from 'react';
import JsonLd from '@/components/seo/JsonLd';
import { faqSchema } from '@/lib/schemas';

const FAQS = [
  {
    q: '¿Qué es la cerámica artesanal?',
    a: 'La cerámica artesanal es el arte de crear objetos utilitarios o decorativos a partir de arcilla natural, trabajada a mano o a torno por un artesano. A diferencia de la cerámica industrial, cada pieza artesanal es única: lleva las huellas del proceso manual, la personalidad de quien la crea y variaciones naturales en textura y color. En Tierra Viva Cerámica trabajamos con arcilla natural de alta calidad, modelamos cada pieza individualmente y aplicamos esmaltes que preparamos en nuestro propio taller. El resultado son objetos que no solo son bellos, sino que cuentan una historia.',
  },
  {
    q: '¿En qué se diferencia la cerámica artesanal de la industrial?',
    a: 'La cerámica industrial se produce en cadenas de fabricación automatizadas con moldes estandarizados, lo que garantiza uniformidad pero elimina toda singularidad. La cerámica artesanal, en cambio, se trabaja pieza a pieza con las manos del artesano: cada curvatura, cada acabado y cada detalle es único e irrepetible. Los materiales artesanales suelen ser más naturales y sostenibles, los procesos más lentos y conscientes, y el resultado final un objeto con carácter propio que no encontrarás en ninguna otra parte. Comprar cerámica artesanal es apoyar un oficio tradicional y adquirir algo verdaderamente especial.',
  },
  {
    q: '¿Cómo se hace una pieza de cerámica a mano?',
    a: 'El proceso comienza con la preparación de la arcilla: se amasa a mano para eliminar burbujas de aire que podrían causar grietas durante la cocción. Después modelamos la pieza, bien a torno (haciendo girar la arcilla y dándole forma con las manos) o con técnicas de construcción manual como rollos, planchas o pellizco. Una vez formada, la pieza se deja secar lentamente hasta quedar completamente seca al tacto. Luego se somete a una primera cocción en el horno, el bizcocho, que endurece la arcilla. Tras enfriarse, aplicamos los esmaltes —a menudo preparados por nosotros mismos con óxidos minerales y materias primas naturales— y realizamos una segunda cocción a alta temperatura que vitrifica el esmalte y da el acabado definitivo.',
  },
  {
    q: '¿Cómo cuidar y limpiar piezas de cerámica artesanal?',
    a: 'Para preservar la belleza de tus piezas artesanales, lo más recomendable es lavarlas a mano con agua tibia y jabón suave. Evita el lavavajillas si no se especifica que la pieza es apta para ello, ya que los detergentes agresivos y el calor intenso pueden dañar los esmaltes o provocar microfisuras. No sometas las piezas a cambios bruscos de temperatura (por ejemplo, sacarlas directamente del frigorífico al horno). Para guardarlas, asegúrate de que estén completamente secas antes de apilarlas, y si es posible coloca un trapo suave entre ellas para evitar arañazos. Con estos cuidados básicos, tus piezas artesanales durarán toda la vida.',
  },
  {
    q: '¿Es seguro usar cerámica artesanal para alimentos y bebidas?',
    a: 'Sí, siempre que la cerámica haya sido correctamente esmaltada y cocida a las temperaturas adecuadas. En Tierra Viva Cerámica utilizamos esmaltes libres de plomo y cadmio, seguros para uso alimentario. Nuestras piezas pasan por procesos de cocción controlados que aseguran la vitrificación completa del esmalte, creando una superficie no porosa, higiénica y segura para el contacto con alimentos y bebidas. Si tienes alguna duda sobre una pieza específica, no dudes en consultarnos directamente.',
  },
  {
    q: '¿Puedo hacer un encargo personalizado en Tierra Viva?',
    a: 'Sí, los encargos personalizados son una de nuestras especialidades. Puedes solicitar figuras con nombres, colores, diseños o formas específicas. Trabajamos contigo para entender qué quieres conseguir y te proponemos opciones adaptadas a tus preferencias. Los encargos más habituales son figuras personalizadas como regalos para ocasiones especiales: cumpleaños, bodas, bautizos, o simplemente para tener algo único y significativo en casa. Para iniciar un encargo, puedes contactarnos a través de Instagram @tierravivaceramica o directamente desde nuestra tienda online.',
  },
  {
    q: '¿Cuánto tarda en entregarse un encargo personalizado?',
    a: 'El plazo habitual para un encargo personalizado es de aproximadamente 3 semanas desde la confirmación y el pago. Este tiempo incluye el modelado de la pieza, el tiempo de secado necesario (que no se puede acelerar sin comprometer la calidad), la primera cocción, el esmaltado y la segunda cocción. Una vez lista, la enviamos a toda España de forma segura y bien embalada. Si necesitas la pieza para una fecha específica, consúltanos con antelación suficiente y haremos todo lo posible por ajustarnos a tus plazos.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-tierra-50">
      <JsonLd schemas={[faqSchema(FAQS)]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-musgo text-sm font-medium tracking-widest uppercase mb-3">
            Preguntas frecuentes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-tierra-700">
            Todo lo que necesitas saber
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-tierra-100 overflow-hidden"
              >
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4 group"
                >
                  <span className="font-medium text-tierra-700 group-hover:text-tierra-600 transition-colors leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-6 h-6 rounded-full border border-tierra-200 flex items-center justify-center text-tierra-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="text-tierra-600 leading-relaxed text-sm sm:text-base">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-tierra-500 text-sm">
            ¿Tienes más preguntas?{' '}
            <a
              href="https://www.instagram.com/tierravivaceramica/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tierra-600 hover:text-tierra-700 underline underline-offset-2 transition-colors"
            >
              Escríbenos en Instagram
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
