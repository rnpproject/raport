import { NextRequest, NextResponse } from 'next/server';
import { normalizeState } from '@/lib/defaultSeed';
import { getSessionFromRequest } from '@/lib/session';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabaseAdmin';
import type { RaportState } from '@/lib/types';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const session = getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Sesi login tidak ditemukan.' }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: 'Supabase belum dikonfigurasi.' }, { status: 503 });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('schools')
      .select('npsn, state_json')
      .eq('npsn', session.npsn)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({ ok: false, error: 'Data sekolah tidak ditemukan.' }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      npsn: data.npsn,
      state: normalizeState(data.state_json, data.npsn),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal memuat data dari Supabase.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const session = getSessionFromRequest(req);
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Sesi login telah berakhir.' }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: 'Supabase belum dikonfigurasi.' }, { status: 503 });
  }

  try {
    const body = (await req.json().catch(() => null)) as { state?: RaportState } | null;
    if (!body || !body.state || typeof body.state !== 'object') {
      return NextResponse.json({ ok: false, error: 'Payload state tidak valid.' }, { status: 400 });
    }

    const normalized = normalizeState(body.state, session.npsn);
    const supabase = getSupabaseAdmin();
    const { error } = await supabase
      .from('schools')
      .update({
        nama_sekolah: normalized.sekolah.nama || '',
        state_json: normalized,
      })
      .eq('npsn', session.npsn);

    if (error) {
      return NextResponse.json(
        { ok: false, error: `Gagal menyimpan ke Supabase: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan data ke Supabase.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
