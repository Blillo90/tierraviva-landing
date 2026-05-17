import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/lib/blog-posts';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

export const metadata: Metadata = {
  title: 'Blog de cerámica artesanal | Tierra Viva Cerámica',
  description:
    'Artículos sobre cerámica artesanal, cuidados, decoración, historia y regalos únicos. Aprende todo sobre la cerámica hecha a mano en el blog de Tierra Viva Cerámica.',
  keywords: [
    'blog cerámica artesanal',
    'guía cerámica hecha a mano',
    'decoración con cerámica',
    'cuidados cerámica',
    'historia cerámica',
    'regalos artesanales',
  ],
  alternates: {
    canonical: '/blog',
  },
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

const BREADCRUMB_ITEMS = [
  { name: 'Inicio', url: '/' },
  { name: 'Blog', url: '/blog' },
];

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <Breadcrumbs items={BREADCRUMB_ITEMS} />

      <div className="mb-12">
        <p className="text-musgo text-sm font-medium tracking-widest uppercase mb-3">Artículos</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-tierra-700 mb-4">
          Blog de cerámica artesanal
        </h1>
        <p className="text-tierra-500 text-lg max-w-2xl">
          Ideas, guías y reflexiones sobre el arte de la cerámica hecha a mano, la decoración y los regalos artesanales.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col bg-white rounded-2xl border border-tierra-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            {post.coverImage && (
              <Link href={`/blog/${post.slug}`} className="block relative aspect-[4/3] overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </Link>
            )}
            <div className="flex flex-col flex-1 p-6">
              <div className="flex items-center gap-3 mb-3 text-xs text-tierra-400">
                <span className="bg-tierra-50 text-tierra-600 px-2 py-0.5 rounded-full font-medium">
                  {post.category}
                </span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readingTime} min</span>
              </div>
              <Link href={`/blog/${post.slug}`}>
                <h2 className="font-serif text-xl text-tierra-700 mb-2 leading-snug group-hover:text-tierra-600 transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="text-tierra-500 text-sm leading-relaxed flex-1 mb-4">
                {post.description}
              </p>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-tierra-600 hover:text-tierra-700 transition-colors"
              >
                Leer artículo
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
