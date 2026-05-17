'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowser } from '@/lib/supabase/browser';
import { Loader2, Lock } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const supabase = createSupabaseBrowser();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError('Credenciales incorrectas. Verifica tu email y contraseña.');
      setLoading(false);
      return;
    }

    router.push('/admin');
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <svg
            width="52"
            height="52"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-3"
          >
            <circle cx="17" cy="17" r="17" fill="#7d4e20" />
            <circle cx="17" cy="10" r="4.5" fill="#f5e6d3" />
            <circle cx="13.5" cy="7" r="1.3" fill="#6b7c5c" />
            <circle cx="17" cy="5.5" r="1.3" fill="#6b7c5c" />
            <circle cx="20.5" cy="7" r="1.3" fill="#6b7c5c" />
            <ellipse cx="17" cy="23" rx="6.5" ry="8" fill="#f5e6d3" />
            <line x1="17" y1="20" x2="17" y2="26" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
            <line x1="17" y1="22" x2="14.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
            <line x1="17" y1="22" x2="19.5" y2="20" stroke="#c4856a" strokeWidth="1" strokeLinecap="round" />
          </svg>
          <div className="text-center">
            <p className="text-[10px] font-semibold tracking-[0.3em] text-tierra-400 uppercase">Tierra</p>
            <p className="font-serif text-2xl font-bold text-tierra-700 leading-none">Viva</p>
          </div>
          <p className="text-tierra-500 text-sm mt-3">Panel de administración</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-sm border border-tierra-100 p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock size={16} className="text-tierra-500" />
            <h1 className="text-tierra-700 font-semibold text-sm">Iniciar sesión</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-tierra-600 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-tierra-200 text-sm text-tierra-700 placeholder-tierra-300 focus:outline-none focus:ring-2 focus:ring-tierra-400 focus:border-transparent transition-shadow"
                placeholder="admin@tierravivaceramica.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-medium text-tierra-600 mb-1.5">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-tierra-200 text-sm text-tierra-700 placeholder-tierra-300 focus:outline-none focus:ring-2 focus:ring-tierra-400 focus:border-transparent transition-shadow"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-tierra-600 text-white font-medium text-sm px-4 py-2.5 rounded-full hover:bg-tierra-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Entrando…
                </>
              ) : (
                'Acceder'
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-tierra-400 mt-6">
          <a href="/" className="hover:text-tierra-600 transition-colors">
            ← Volver a la tienda
          </a>
        </p>
      </div>
    </div>
  );
}
