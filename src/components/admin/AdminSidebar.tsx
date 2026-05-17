'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Package, Tag, LogOut, ExternalLink } from 'lucide-react';
import { createSupabaseBrowser } from '@/lib/supabase/browser';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/productos', label: 'Productos', icon: Package },
  { href: '/admin/categorias', label: 'Categorías', icon: Tag },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowser();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <aside className="w-64 shrink-0 bg-tierra-700 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-tierra-600">
        <Link href="/admin" className="flex items-center gap-3 group">
          <svg
            width="36"
            height="36"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="17" cy="17" r="17" fill="#c4856a" />
            <circle cx="17" cy="10" r="4.5" fill="#f5e6d3" />
            <circle cx="13.5" cy="7" r="1.3" fill="#f9f3eb" />
            <circle cx="17" cy="5.5" r="1.3" fill="#f9f3eb" />
            <circle cx="20.5" cy="7" r="1.3" fill="#f9f3eb" />
            <ellipse cx="17" cy="23" rx="6.5" ry="8" fill="#f5e6d3" />
            <line x1="17" y1="20" x2="17" y2="26" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
            <line x1="17" y1="22" x2="14.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
            <line x1="17" y1="22" x2="19.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="text-[9px] font-semibold tracking-[0.25em] text-tierra-300 uppercase">
              Tierra
            </span>
            <span className="font-serif text-lg font-bold text-crema leading-none -mt-px">
              Viva
            </span>
          </div>
        </Link>
        <p className="text-tierra-300 text-xs mt-2 tracking-wide">Panel de administración</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-tierra-600 text-crema'
                  : 'text-tierra-200 hover:bg-tierra-600/50 hover:text-crema'
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-3 py-4 border-t border-tierra-600 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-tierra-300 hover:bg-tierra-600/50 hover:text-crema transition-colors duration-150 w-full"
        >
          <ExternalLink size={18} />
          Ver tienda
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-tierra-300 hover:bg-tierra-600/50 hover:text-crema transition-colors duration-150 w-full"
        >
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
