import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

export async function GET() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const {
    name,
    description,
    price,
    stock,
    images,
    category,
    stripe_price_id,
    active,
    discount,
    featured,
    slug,
  } = body;

  if (!name || price == null) {
    return NextResponse.json(
      { error: 'name y price son obligatorios' },
      { status: 400 }
    );
  }

  if (typeof price !== 'number' || price < 0) {
    return NextResponse.json({ error: 'price debe ser un número positivo' }, { status: 400 });
  }

  if (discount != null && (typeof discount !== 'number' || discount < 0 || discount > 100)) {
    return NextResponse.json({ error: 'discount debe estar entre 0 y 100' }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('products')
    .insert({
      name,
      description: description ?? null,
      price,
      stock: stock ?? 0,
      images: images ?? [],
      category: category ?? null,
      stripe_price_id: stripe_price_id ?? null,
      active: active ?? true,
      discount: discount ?? 0,
      featured: featured ?? false,
      slug: slug ?? null,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
