import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PublicShell from './PublicShell';
import JsonLd from '@/components/seo/JsonLd';
import { organizationSchema, webSiteSchema, localBusinessSchema } from '@/lib/schemas';

const playfair = Playfair_Display({
  variable: '--font-serif',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tierraviva-landing.vercel.app';

export const metadata: Metadata = {
  title: {
    template: '%s | Tierra Viva Cerámica',
    default: 'Tierra Viva Cerámica — Cerámica artesanal hecha a mano en España',
  },
  description:
    'Cerámica artesanal única hecha a mano en España. Figuras de arcilla, piezas únicas y encargos personalizados que llenan tu hogar de calidez y autenticidad.',
  keywords: [
    'cerámica artesanal',
    'cerámica hecha a mano',
    'figuras de cerámica',
    'decoración artesanal',
    'cerámica española',
    'piezas únicas',
    'taller cerámica',
  ],
  metadataBase: new URL(siteUrl),
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Tierra Viva Cerámica',
    description: 'Cerámica artesanal hecha a mano, pensada para vivir.',
    url: siteUrl,
    siteName: 'Tierra Viva Cerámica',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/images/500251151_18047853023389069_3802307520166181032_n.jpeg`,
        width: 1080,
        height: 1080,
        alt: 'Guerreras del Barro — Cerámica artesanal Tierra Viva',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tierra Viva Cerámica',
    description: 'Cerámica artesanal hecha a mano, pensada para vivir.',
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <JsonLd schemas={[organizationSchema(), webSiteSchema(), localBusinessSchema()]} />
      </head>
      <body className="min-h-screen flex flex-col bg-crema text-foreground antialiased">
        <CartProvider>
          <PublicShell navbar={<Navbar />} footer={<Footer />}>
            {children}
          </PublicShell>
        </CartProvider>
      </body>
    </html>
  );
}
