export default function Instagram() {
  return (
    <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto text-center">
      <p className="text-musgo text-sm font-medium tracking-widest uppercase mb-3">Síguenos</p>
      <h2 className="font-serif text-3xl text-tierra-700 mb-2">@tierravivaceramica</h2>
      <p className="text-tierra-500 mb-8">Únete a nuestra comunidad y descubre el proceso detrás de cada pieza.</p>
      <a
        href="https://www.instagram.com/tierravivaceramica/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-tierra-600 text-white px-6 py-3 rounded-lg hover:bg-tierra-700 transition-colors font-medium"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="white" strokeWidth="2" fill="none" />
          <circle cx="12" cy="12" r="4" stroke="white" strokeWidth="2" fill="none" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="white" />
        </svg>
        Ver en Instagram
      </a>
    </section>
  );
}
