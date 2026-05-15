import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseAdmin } from '@/lib/supabase/server';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature');

  if (!sig) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error('[webhook] Signature error:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;

    let items: Array<{ id: string; quantity: number }> = [];
    try {
      items = JSON.parse(session.metadata?.items ?? '[]');
    } catch {
      items = [];
    }

    await supabaseAdmin.from('orders').insert({
      stripe_session_id: session.id,
      customer_email: session.customer_details?.email ?? '',
      customer_name: session.customer_details?.name ?? null,
      items: items,
      total: (session.amount_total ?? 0) / 100,
      status: 'paid',
      shipping_address: session.customer_details?.address ?? null,
    });

    for (const item of items) {
      await supabaseAdmin.rpc('decrement_stock', {
        product_id: item.id,
        amount: item.quantity,
      });
    }
  }

  return NextResponse.json({ received: true });
}
