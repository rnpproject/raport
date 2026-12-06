import { NextRequest, NextResponse } from 'next/server';
import { normalizeState } from '@/lib/defaultSeed';
import { clearSessionCookie, getSessionFromRequest } from '@/lib/session';
import { getSupabaseAdmin, isSupabaseConfigured } from '@/lib/supabaseAdmin';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  const supabaseConfigured = isSupabaseConfigured();
  const session = getSessionFromRequest(req);

  if (!session || !supabaseConfigured) {
    return NextResponse.json({
      authenticated: false,
      supabaseConfigured,
    });
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('schools')
      .select('npsn, state_json')
      .eq('npsn', session.npsn)
      .maybeSingle();

    if (error || !data) {
      const res = NextResponse.json({
        authenticated: false,
        supabaseConfigured,
      });
      clearSessionCookie(res, req);
      return res;
    }

    return NextResponse.json({
      authenticated: true,
      npsn: data.npsn,
      supabaseConfigured,
      state: normalizeState(data.state_json, data.npsn),
    });
  } catch {
    return NextResponse.json({
      authenticated: false,
      supabaseConfigured,
    });
  }
}
