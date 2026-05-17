import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PublicShell from './PublicShell';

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tierraviva.vercel.app';

export const metadata: Metadata = {
  title: 'Tierra Viva Cerámica — Cerámica artesanal hecha a mano',
  description:
    'Cerámica artesanal única hecha a mano. Descubre tazas, cuencos y piezas de arcilla natural que llenan tu hogar de calidez y autenticidad.',
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: 'Tierra Viva Cerámica',
    description: 'Cerámica artesanal hecha a mano, pensada para vivir.',
    url: siteUrl,
    siteName: 'Tierra Viva Cerámica',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Tierra Viva Cerámica',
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
