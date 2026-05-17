import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-tierra-700 text-tierra-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <svg width="30" height="30" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="17" cy="17" r="17" fill="#f5e6d3" opacity="0.15" />
                <circle cx="17" cy="10" r="4.5" fill="#f5e6d3" />
                <circle cx="13.5" cy="7" r="1.3" fill="#6b7c5c" />
                <circle cx="17" cy="5.5" r="1.3" fill="#6b7c5c" />
                <circle cx="20.5" cy="7" r="1.3" fill="#6b7c5c" />
                <ellipse cx="17" cy="23" rx="6.5" ry="8" fill="#f5e6d3" />
                <line x1="17" y1="20" x2="17" y2="26" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
                <line x1="17" y1="22" x2="14.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
                <line x1="17" y1="22" x2="19.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[8px] font-semibold tracking-[0.28em] text-tierra-300 uppercase">Tierra</span>
                <span className="font-serif text-base font-bold text-white leading-none -mt-px">Viva</span>
              </div>
            </div>
            <p className="text-sm text-tierra-300 leading-relaxed">
              Cerámica artesanal hecha a mano con amor por la arcilla y la naturaleza.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-tierra-200 uppercase tracking-wider mb-3">Navegación</p>
            <ul className="space-y-2">
              <li><Link href="/tienda" className="text-sm text-tierra-300 hover:text-white transition-colors">Tienda</Link></li>
              <li><Link href="/blog" className="text-sm text-tierra-300 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/sobre-nosotros" className="text-sm text-tierra-300 hover:text-white transition-colors">Sobre nosotros</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-tierra-200 uppercase tracking-wider mb-3">Síguenos</p>
            <a
              href="https://www.instagram.com/tierravivaceramica/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Tierra Viva Cerámica"
              className="inline-flex items-center gap-2 text-sm text-tierra-300 hover:text-white transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="ig-grad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f09433" />
                    <stop offset="25%" stopColor="#e6683c" />
                    <stop offset="50%" stopColor="#dc2743" />
                    <stop offset="75%" stopColor="#cc2366" />
                    <stop offset="100%" stopColor="#bc1888" />
                  </linearGradient>
                </defs>
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="url(#ig-grad)" strokeWidth="2" fill="none" />
                <circle cx="12" cy="12" r="4" stroke="url(#ig-grad)" strokeWidth="2" fill="none" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="url(#ig-grad)" />
              </svg>
              @tierravivaceramica
            </a>
          </div>
        </div>

        <div className="border-t border-tierra-600 mt-10 pt-6 text-center">
          <p className="text-xs text-tierra-400">
            © {new Date().getFullYear()} Tierra Viva Cerámica. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
