import Image from 'next/image';

export default function BrandStory() {
  return (
    <section className="py-20 bg-tierra-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-lg relative">
              <Image
                src="/images/499886546_18047853032389069_5588054085448266523_n.jpeg"
                alt="Figura Diosa Joel — Tierra Viva Cerámica"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden shadow-md border-4 border-crema hidden lg:block">
              <div className="relative w-full h-full">
                <Image
                  src="/images/500251151_18047853023389069_3802307520166181032_n.jpeg"
                  alt="Guerreras del Barro — Tierra Viva Cerámica"
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-musgo text-sm font-medium tracking-widest uppercase">Nuestra historia</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-tierra-700 leading-snug">
              Del barro nacen las<br />historias que perduran
            </h2>
            <p className="text-tierra-600 leading-relaxed">
              Tierra Viva Cerámica nació del amor por lo artesanal y la convicción de que los objetos cotidianos pueden ser bellos. Cada taza, cada cuenco, cada pieza que sale de nuestro taller lleva impresa la huella de las manos que la crearon.
            </p>
            <p className="text-tierra-600 leading-relaxed">
              Trabajamos con arcillas naturales, esmaltes elaborados a mano y técnicas tradicionales que honran el oficio. No producimos en serie. Cada pieza es única, con su carácter propio, su textura y su alma.
            </p>
            <div className="flex gap-8 pt-2">
              <div>
                <p className="font-serif text-3xl font-semibold text-tierra-600">+500</p>
                <p className="text-sm text-tierra-500">Piezas creadas</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-tierra-600">100%</p>
                <p className="text-sm text-tierra-500">Artesanal</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-tierra-600">Único</p>
                <p className="text-sm text-tierra-500">Cada pieza</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
