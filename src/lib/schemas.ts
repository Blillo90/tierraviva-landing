import { Product } from '@/types';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tierraviva-landing.vercel.app';

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Tierra Viva Cerámica',
    url: SITE_URL,
    logo: `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
    description:
      'Taller artesanal de cerámica hecha a mano. Creamos figuras únicas de arcilla con técnicas tradicionales y esmaltes naturales.',
    sameAs: ['https://www.instagram.com/tierravivaceramica/'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: 'Spanish',
    },
  };
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Tierra Viva Cerámica',
    description:
      'Taller artesanal de cerámica hecha a mano en España. Figuras únicas de arcilla, decoración artesanal y encargos personalizados.',
    url: SITE_URL,
    logo: `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
    image: `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Cash, Credit Card',
    areaServed: {
      '@type': 'Country',
      name: 'España',
    },
    sameAs: ['https://www.instagram.com/tierravivaceramica/'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cerámica artesanal',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Figuras de cerámica artesanal' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Encargos personalizados de cerámica' } },
      ],
    },
  };
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Tierra Viva Cerámica',
    url: SITE_URL,
    description:
      'Cerámica artesanal hecha a mano. Figuras únicas de arcilla, decoración artesanal y encargos personalizados.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/tienda?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function productSchema(product: Product) {
  const mainImage = product.images?.[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description ?? `${product.name} — Cerámica artesanal hecha a mano.`,
    image: mainImage
      ? mainImage.startsWith('http')
        ? mainImage
        : `${SITE_URL}${mainImage}`
      : `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
    brand: {
      '@type': 'Brand',
      name: 'Tierra Viva Cerámica',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.price.toFixed(2),
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      url: `${SITE_URL}/tienda/${product.slug ?? product.id}`,
      seller: {
        '@type': 'Organization',
        name: 'Tierra Viva Cerámica',
      },
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleSchema(post: {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
  coverImage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    image: post.coverImage
      ? `${SITE_URL}${post.coverImage}`
      : `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
    author: {
      '@type': 'Organization',
      name: 'Tierra Viva Cerámica',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Tierra Viva Cerámica',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export function itemListSchema(products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Colección de cerámica artesanal Tierra Viva',
    description: 'Piezas únicas de cerámica artesanal hecha a mano.',
    url: `${SITE_URL}/tienda`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/tienda/${product.slug ?? product.id}`,
      name: product.name,
    })),
  };
}
