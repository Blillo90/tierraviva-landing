import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, getBlogPost, getRelatedPosts } from '@/lib/blog-posts';
import { articleSchema } from '@/lib/schemas';
import JsonLd from '@/components/seo/JsonLd';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tierraviva-landing.vercel.app';

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      url: `${siteUrl}/blog/${post.slug}`,
      images: post.coverImage
        ? [{ url: `${siteUrl}${post.coverImage}`, width: 1200, height: 630, alt: post.title }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug, post.category, 2);

  return (
    <>
      <JsonLd schemas={[articleSchema(post)]} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Breadcrumbs
          items={[
            { name: 'Inicio', url: '/' },
            { name: 'Blog', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` },
          ]}
        />

        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 text-sm text-tierra-400">
            <span className="bg-tierra-50 text-tierra-600 px-3 py-0.5 rounded-full font-medium text-xs">
              {post.category}
            </span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readingTime} min de lectura</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-tierra-700 leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-tierra-500 text-lg leading-relaxed">{post.description}</p>
        </header>

        {post.coverImage && (
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10 shadow-sm">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        <div
          className="article-content prose max-w-none
            prose-headings:font-serif prose-headings:text-tierra-700
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:text-tierra-600 prose-p:leading-relaxed prose-p:mb-5
            prose-ul:text-tierra-600 prose-ul:space-y-2
            prose-li:leading-relaxed
            prose-strong:text-tierra-700"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-tierra-100">
            <p className="text-sm text-tierra-400 mb-3">Etiquetas</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-tierra-50 text-tierra-600 px-3 py-1 rounded-full border border-tierra-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-tierra-700 mb-6">Artículos relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((relPost) => (
                <Link
                  key={relPost.slug}
                  href={`/blog/${relPost.slug}`}
                  className="group flex flex-col bg-white rounded-xl border border-tierra-100 overflow-hidden hover:shadow-md transition-shadow"
                >
                  {relPost.coverImage && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={relPost.coverImage}
                        alt={relPost.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <p className="text-xs text-tierra-400 mb-2">{formatDate(relPost.date)}</p>
                    <h3 className="font-serif text-lg text-tierra-700 leading-snug group-hover:text-tierra-600 transition-colors">
                      {relPost.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-tierra-600 hover:text-tierra-700 transition-colors"
          >
            <span aria-hidden="true">←</span>
            Volver al blog
          </Link>
        </div>
      </div>
    </>
  );
}
