import { NextRequest, NextResponse } from 'next/server';
import { createFreshSchoolState, normalizeState } from '@/lib/defaultSeed';
import { hashPin, setSessionCookie, verifyPin } from '@/lib/session';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabaseAdmin';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      npsn?: string;
      pin?: string;
    };

    const npsn = String(body.npsn || '').trim().replace(/\s+/g, '');
    const pin = String(body.pin || '').trim();

    if (!npsn) {
      return NextResponse.json(
        { ok: false, error: 'NPSN wajib diisi.' },
        { status: 400 }
      );
    }

    if (!/^[A-Za-z0-9]{4,20}$/.test(npsn)) {
      return NextResponse.json(
        { ok: false, error: 'NPSN harus terdiri dari 4 sampai 20 huruf atau angka tanpa spasi.' },
        { status: 400 }
      );
    }

    if (!pin || pin.length < 4 || pin.length > 20) {
      return NextResponse.json(
        { ok: false, error: 'PIN harus terdiri dari 4 sampai 20 karakter.' },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Database Supabase belum dikonfigurasi pada server ini. Isi SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local (atau Vercel), atau gunakan Mode Demo tanpa login.',
        },
        { status: 503 }
      );
    }

    const supabase = getSupabaseAdmin();

    const { data: existing, error: selectErr } = await supabase
      .from('schools')
      .select('id, npsn, pin_hash, state_json')
      .eq('npsn', npsn)
      .maybeSingle();

    if (selectErr) {
      return NextResponse.json(
        {
          ok: false,
          error: `Gagal membaca database Supabase: ${selectErr.message}`,
        },
        { status: 500 }
      );
    }

    // Jika NPSN belum ada di database -> buat otomatis dengan PIN yang dimasukkan
    if (!existing) {
      const freshState = createFreshSchoolState(npsn);
      const pinHash = hashPin(pin);

      const { error: insertErr } = await supabase.from('schools').insert({
        npsn,
        pin_hash: pinHash,
        nama_sekolah: freshState.sekolah.nama || '',
        state_json: freshState,
      });

      if (insertErr) {
        return NextResponse.json(
          {
            ok: false,
            error: `Gagal membuat akun sekolah otomatis: ${insertErr.message}`,
          },
          { status: 500 }
        );
      }

      const res = NextResponse.json({
        ok: true,
        created: true,
        npsn,
        state: freshState,
      });
      setSessionCookie(res, npsn, req);
      return res;
    }

    // Jika NPSN sudah ada -> verifikasi PIN
    const pinValid = verifyPin(pin, existing.pin_hash);
    if (!pinValid) {
      return NextResponse.json(
        {
          ok: false,
          error: 'PIN tidak sesuai untuk NPSN ini. Silakan periksa kembali PIN Anda.',
        },
        { status: 401 }
      );
    }

    const normalized = normalizeState(existing.state_json, npsn);
    const res = NextResponse.json({
      ok: true,
      created: false,
      npsn,
      state: normalized,
    });
    setSessionCookie(res, npsn, req);
    return res;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat memproses login.';
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
