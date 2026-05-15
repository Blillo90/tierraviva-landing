# Tierra Viva Cerámica

Tienda online de cerámica artesanal. Next.js 16 + Tailwind CSS v4 + Supabase + Stripe.

## Variables de entorno

Copia `.env.local.example` a `.env.local` y rellena los valores:

```bash
cp .env.local.example .env.local
```

| Variable | Dónde obtenerla |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe Dashboard → Developers → API keys |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Developers → Webhooks |
| `NEXT_PUBLIC_SITE_URL` | URL de producción (ej: `https://tierraviva.vercel.app`) |

## Base de datos (Supabase)

1. Abre Supabase Dashboard → SQL Editor
2. Pega y ejecuta el contenido de `supabase/schema.sql`

Esto crea las tablas `products` y `orders`, activa RLS con las políticas necesarias, y crea la función `decrement_stock`.

## Webhook de Stripe

1. En Stripe Dashboard → Developers → Webhooks → Add endpoint
2. URL: `https://[tu-dominio]/api/webhooks/stripe`
3. Evento a escuchar: `checkout.session.completed`
4. Copia el **Signing secret** y ponlo en `STRIPE_WEBHOOK_SECRET`

Para desarrollo local usa [Stripe CLI](https://stripe.com/docs/stripe-cli):
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Deploy en Vercel

```bash
vercel --prod
```

Configura las variables de entorno en Vercel Dashboard antes del primer deploy.
