import { NextRequest, NextResponse } from 'next/server';
import { createServerClientWrapper } from '@/lib/supabase/serverClient';
import type { Database } from '@/types/supabase';

export async function POST(req: NextRequest) {
  const supabase = createServerClientWrapper();
  const { userId, action, kundli } = await req.json();

  try {
    if (action === "save") {
      // Insert or update user kundli data
      const { error } = await supabase
        .from('suhag_users')
        .upsert({ 
          id: userId, 
          kundli: kundli as Database['public']['Tables']['suhag_users']['Insert']['kundli'],
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      
      return NextResponse.json({ success: true });
    }

    // Load existing kundli
    const { data, error } = await supabase
      .from('suhag_users')
      .select('kundli')
      .eq('id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows

    return NextResponse.json({ kundli: data?.kundli || null });
  } catch (error) {
    console.error('Supabase error:', error);
    return NextResponse.json({ kundli: null, error: 'Failed to load data' });
  }
}
