import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createHash, randomBytes } from 'crypto';
import { isDemoActive } from '@/lib/demo';
import { createDemoApiKey, demoApiKeys } from '@/lib/demo-data';

function hashKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) return NextResponse.json(demoApiKeys);
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: keys, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json(
      (keys || []).map((k) => ({
        id: k.id,
        name: k.name,
        keyPrefix: k.key_prefix,
        lastUsed: k.last_used,
        expiresAt: k.expires_at,
        active: k.active,
        created: k.created_at,
      }))
    );
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      if (await isDemoActive()) {
        // Demo Mode: generate a fake key client-side, never persist it.
        const body = (await request.json().catch(() => ({}))) as { name?: string };
        return NextResponse.json(createDemoApiKey(body.name || 'API Key'), {
          status: 201,
        });
      }
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = (await request.json()) as { name?: string };
    const name = body.name?.trim() || 'API Key';

    const rawKey = `lm_live_${randomBytes(16).toString('hex')}`;
    const keyPrefix = `${rawKey.slice(0, 8)}...${rawKey.slice(-4)}`;

    const { data: key, error } = await supabase
      .from('api_keys')
      .insert({
        user_id: user.id,
        name,
        key_prefix: keyPrefix,
        key_hash: hashKey(rawKey),
        active: true,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json(
      {
        key: {
          id: key.id,
          name: key.name,
          keyPrefix: keyPrefix,
          lastUsed: key.last_used,
          expiresAt: key.expires_at,
          active: key.active,
          created: key.created_at,
        },
        fullKey: rawKey,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
