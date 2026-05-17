export const dynamic = 'force-dynamic';

import { supabase } from '@/lib/supabase/client';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import AddToCartButton from './AddToCartButton';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getProduct(idOrSlug: string) {
  // Try by slug first, then by id
  const { data: bySlug } = await supabase
    .from('products')
    .select('*')
    .eq('slug', idOrSlug)
    .eq('active', true)
    .maybeSingle();

  if (bySlug) return bySlug;

  const { data: byId } = await supabase
    .from('products')
    .select('*')
    .eq('id', idOrSlug)
    .eq('active', true)
    .maybeSingle();

  return byId;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — Tierra Viva Cerámica`,
    description: product.description ?? `${product.name} — Cerámica artesanal hecha a mano.`,
    openGraph: {
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const images: string[] = product.images ?? [];
  const mainImage = images[0] ?? null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-tierra-50">
            {mainImage ? (
              <Image
                src={mainImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">🏺</div>
            )}
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.slice(1, 5).map((img, i) => (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-tierra-50">
                  <Image src={img} alt={`${product.name} ${i + 2}`} fill className="object-cover" sizes="25vw" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          {product.category && (
            <span className="text-musgo text-sm font-medium tracking-widest uppercase">{product.category}</span>
          )}
          <h1 className="font-serif text-3xl sm:text-4xl text-tierra-700">{product.name}</h1>
          <p className="font-serif text-3xl text-tierra-600">{product.price.toFixed(2)} €</p>

          {product.description && (
            <p className="text-tierra-600 leading-relaxed">{product.description}</p>
          )}

          <div className="pt-2">
            {product.stock === 0 ? (
              <p className="text-arcilla font-medium">Agotado</p>
            ) : (
              <>
                {product.stock <= 2 && (
                  <p className="text-arcilla text-sm mb-3">¡Quedan pocas unidades!</p>
                )}
                <AddToCartButton product={product} />
              </>
            )}
          </div>

          <div className="border-t border-tierra-100 pt-6 space-y-2 text-sm text-tierra-500">
            <p>✓ Pieza única hecha a mano</p>
            <p>✓ Arcilla natural y esmaltes artesanales</p>
            <p>✓ Envío a toda España</p>
          </div>
        </div>
      </div>
    </div>
  );
}
