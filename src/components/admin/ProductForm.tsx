'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { slugify } from '@/lib/slugify';
import ImageUpload from './ImageUpload';
import { useToast } from '@/context/ToastContext';
import type { Category, Product } from '@/types';

interface ProductFormProps {
  initialData?: Product;
}

interface FormState {
  name: string;
  slug: string;
  description: string;
  price: string;
  discount: string;
  stock: string;
  category: string;
  featured: boolean;
  active: boolean;
  images: string[];
}

export default function ProductForm({ initialData }: ProductFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const isEditing = !!initialData;

  const [form, setForm] = useState<FormState>({
    name: initialData?.name ?? '',
    slug: initialData?.slug ?? '',
    description: initialData?.description ?? '',
    price: initialData?.price?.toString() ?? '',
    discount: initialData?.discount?.toString() ?? '0',
    stock: initialData?.stock?.toString() ?? '0',
    category: initialData?.category ?? '',
    featured: initialData?.featured ?? false,
    active: initialData?.active ?? true,
    images: initialData?.images ?? [],
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(!!initialData?.slug);

  useEffect(() => {
    fetch('/api/admin/categories')
      .then((r) => r.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, []);

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: slugManuallyEdited ? prev.slug : slugify(name),
    }));
  };

  const handleSlugChange = (slug: string) => {
    setSlugManuallyEdited(true);
    setForm((prev) => ({ ...prev, slug }));
  };

  const price = parseFloat(form.price) || 0;
  const discount = parseInt(form.discount) || 0;
  const finalPrice = price * (1 - discount / 100);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || null,
      description: form.description.trim() || null,
      price: parseFloat(form.price),
      discount: parseInt(form.discount) || 0,
      stock: parseInt(form.stock) || 0,
      category: form.category || null,
      featured: form.featured,
      active: form.active,
      images: form.images,
    };

    const url = isEditing
      ? `/api/admin/products/${initialData!.id}`
      : '/api/admin/products';
    const method = isEditing ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json();
      showToast(err.error ?? 'Error al guardar el producto', 'error');
      setLoading(false);
      return;
    }

    showToast(
      isEditing ? 'Producto actualizado correctamente' : 'Producto creado correctamente',
      'success'
    );
    router.push('/admin/productos');
    router.refresh();
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg border border-tierra-200 text-sm text-tierra-700 placeholder-tierra-300 focus:outline-none focus:ring-2 focus:ring-tierra-400 focus:border-transparent transition-shadow bg-white';
  const labelClass = 'block text-xs font-medium text-tierra-600 mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Name + Slug */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nombre <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            className={inputClass}
            placeholder="Taza de cerámica artesanal"
          />
        </div>
        <div>
          <label htmlFor="slug" className={labelClass}>
            Slug (URL)
          </label>
          <input
            id="slug"
            type="text"
            value={form.slug}
            onChange={(e) => handleSlugChange(e.target.value)}
            className={inputClass}
            placeholder="taza-ceramica-artesanal"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className={labelClass}>
          Descripción
        </label>
        <textarea
          id="description"
          rows={4}
          value={form.description}
          onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
          className={`${inputClass} resize-y`}
          placeholder="Describe el producto…"
        />
      </div>

      {/* Price + Discount */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="price" className={labelClass}>
            Precio (€) <span className="text-red-500">*</span>
          </label>
          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            required
            value={form.price}
            onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
            className={inputClass}
            placeholder="0.00"
          />
        </div>
        <div>
          <label htmlFor="discount" className={labelClass}>
            Descuento (%)
          </label>
          <input
            id="discount"
            type="number"
            min="0"
            max="100"
            value={form.discount}
            onChange={(e) => setForm((p) => ({ ...p, discount: e.target.value }))}
            className={inputClass}
            placeholder="0"
          />
        </div>
        <div className="flex flex-col justify-end">
          {discount > 0 && price > 0 && (
            <div className="bg-tierra-50 border border-tierra-100 rounded-lg px-3.5 py-2.5 text-sm">
              <p className="text-tierra-400 text-xs">Precio final</p>
              <p className="font-semibold text-tierra-700">{finalPrice.toFixed(2)} €</p>
            </div>
          )}
        </div>
      </div>

      {/* Stock + Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="stock" className={labelClass}>
            Stock
          </label>
          <input
            id="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => setForm((p) => ({ ...p, stock: e.target.value }))}
            className={inputClass}
            placeholder="0"
          />
        </div>
        <div>
          <label htmlFor="category" className={labelClass}>
            Categoría
          </label>
          <select
            id="category"
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
            className={inputClass}
          >
            <option value="">Sin categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Checkboxes */}
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
            className="w-4 h-4 rounded border-tierra-300 text-tierra-600 focus:ring-tierra-400"
          />
          <span className="text-sm text-tierra-600">Destacado</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
            className="w-4 h-4 rounded border-tierra-300 text-tierra-600 focus:ring-tierra-400"
          />
          <span className="text-sm text-tierra-600">Activo (visible en tienda)</span>
        </label>
      </div>

      {/* Images */}
      <div>
        <p className={labelClass}>Imágenes</p>
        <ImageUpload
          value={form.images}
          onChange={(urls) => setForm((p) => ({ ...p, images: urls }))}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 bg-tierra-600 text-white font-medium text-sm px-6 py-2.5 rounded-full hover:bg-tierra-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading && <Loader2 size={15} className="animate-spin" />}
          {isEditing ? 'Guardar cambios' : 'Crear producto'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="text-sm text-tierra-500 hover:text-tierra-700 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
