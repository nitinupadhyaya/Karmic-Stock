// lib/supabase/serverClient.ts
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import type { Database } from '@/types/supabase';

// ✅ Named export (this is what your import expects)
export function createServerClient() {
  return createServerComponentClient<Database>({ cookies });
}

