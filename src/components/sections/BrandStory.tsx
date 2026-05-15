export default function BrandStory() {
  return (
    <section className="py-20 bg-tierra-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden aspect-[4/5] bg-cover bg-center shadow-lg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1604147706283-d7119b5b822c?w=800&q=80')",
              }}
            />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden shadow-md border-4 border-crema hidden lg:block">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1493655430321-7d8b35f9b7f5?w=300&q=80')",
                }}
              />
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
