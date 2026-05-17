'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Plus, Trash2, Tag } from 'lucide-react';
import { useToast } from '@/context/ToastContext';
import type { Category } from '@/types';

export default function CategoriasPage() {
  const { showToast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/categories');
    if (res.ok) {
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    }
    setLoading(false);
  };

  useEffect(() => { fetchCategories(); }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    setCreating(true);
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.trim() }),
    });

    if (res.ok) {
      const created = await res.json();
      setCategories((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
      setNewName('');
      showToast('Categoría creada', 'success');
    } else {
      const err = await res.json();
      showToast(err.error ?? 'Error al crear la categoría', 'error');
    }

    setCreating(false);
  };

  const handleDelete = async (cat: Category) => {
    if (!confirm(`¿Eliminar la categoría "${cat.name}"?`)) return;

    const res = await fetch(`/api/admin/categories?id=${cat.id}`, { method: 'DELETE' });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      showToast('Categoría eliminada', 'success');
    } else {
      showToast('Error al eliminar la categoría', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl text-tierra-700">Categorías</h1>
        <p className="text-tierra-400 text-sm mt-0.5">
          Gestiona las categorías de producto de la tienda.
        </p>
      </div>

      {/* Create form */}
      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm p-6">
        <h2 className="text-sm font-semibold text-tierra-600 mb-4">Nueva categoría</h2>
        <form onSubmit={handleCreate} className="flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Ej: Tazas, Cuencos, Decoración…"
            required
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-tierra-200 text-sm text-tierra-700 placeholder-tierra-300 focus:outline-none focus:ring-2 focus:ring-tierra-400 focus:border-transparent transition-shadow"
          />
          <button
            type="submit"
            disabled={creating || !newName.trim()}
            className="flex items-center gap-1.5 bg-tierra-600 text-white text-sm font-medium px-4 py-2.5 rounded-full hover:bg-tierra-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <Plus size={14} />
            {creating ? 'Creando…' : 'Crear'}
          </button>
        </form>
      </div>

      {/* List */}
      <div className="bg-white rounded-2xl border border-tierra-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-tierra-50">
          <h2 className="text-sm font-semibold text-tierra-600">
            {categories.length} categoría{categories.length !== 1 ? 's' : ''}
          </h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-5 h-5 border-2 border-tierra-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-tierra-400 gap-2">
            <Tag size={24} className="text-tierra-200" />
            <p className="text-sm">No hay categorías aún.</p>
          </div>
        ) : (
          <ul className="divide-y divide-tierra-50">
            {categories.map((cat) => (
              <li key={cat.id} className="flex items-center justify-between px-6 py-3 hover:bg-tierra-50/40 transition-colors">
                <div>
                  <p className="text-sm font-medium text-tierra-700">{cat.name}</p>
                  <p className="text-xs text-tierra-400 font-mono">{cat.slug}</p>
                </div>
                <button
                  onClick={() => handleDelete(cat)}
                  title="Eliminar categoría"
                  className="p-1.5 rounded-lg text-tierra-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
