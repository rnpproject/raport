import { NextResponse } from 'next/server';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabaseAdmin';

export const runtime = 'nodejs';

function toCount(val: unknown): number | null {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string' && val.trim() !== '') {
    const n = Number(val);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

async function fetchStats(increment: boolean) {
  if (!isSupabaseConfigured()) {
    return { ok: true, visits: 0, accounts: 0, configured: false };
  }

  const supabase = getSupabaseAdmin();

  // 1. Hitung jumlah akun sekolah terdaftar dari tabel schools
  let accounts = 0;
  try {
    const { count } = await supabase
      .from('schools')
      .select('id', { count: 'exact', head: true });
    if (typeof count === 'number') {
      accounts = count;
    }
  } catch {
    accounts = 0;
  }

  // 2. Baca / tambah jumlah akses dari tabel app_stats
  let visits: number | null = null;
  let statsReady = false;
  try {
    if (increment) {
      const { data: rpcVal, error: rpcErr } = await supabase.rpc('increment_visit_count');
      const parsedRpc = !rpcErr ? toCount(rpcVal) : null;
      if (parsedRpc !== null) {
        visits = parsedRpc;
        statsReady = true;
      } else {
        // Fallback jika fungsi RPC belum dibuat tapi tabel app_stats sudah ada
        const { data: row, error: selErr } = await supabase
          .from('app_stats')
          .select('visit_count')
          .eq('id', 1)
          .maybeSingle();
        if (!selErr) {
          const curVal = toCount(row?.visit_count) ?? 0;
          const nextVal = curVal + 1;
          const { error: upErr } = await supabase
            .from('app_stats')
            .upsert({ id: 1, visit_count: nextVal, updated_at: new Date().toISOString() });
          if (!upErr) {
            visits = nextVal;
            statsReady = true;
          }
        }
      }
    } else {
      const { data: row, error: selErr } = await supabase
        .from('app_stats')
        .select('visit_count')
        .eq('id', 1)
        .maybeSingle();
      if (!selErr) {
        visits = toCount(row?.visit_count) ?? 0;
        statsReady = true;
      }
    }
  } catch {
    visits = null;
  }

  return { ok: true, visits, accounts, statsReady, configured: true };
}

export async function GET() {
  const result = await fetchStats(false);
  return NextResponse.json(result);
}

export async function POST() {
  const result = await fetchStats(true);
  return NextResponse.json(result);
}
