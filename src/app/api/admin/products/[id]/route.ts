import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';

interface Params {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: Params) {
  const { id } = await params;
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PUT(request: NextRequest, { params }: Params) {
  const { id } = await params;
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
    .update({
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
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const { id } = await params;
  const supabase = getSupabaseAdmin();

  const { error } = await supabase.from('products').delete().eq('id', id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const { id } = await params;
  const body = await request.json();
  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from('products')
    .update(body)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
