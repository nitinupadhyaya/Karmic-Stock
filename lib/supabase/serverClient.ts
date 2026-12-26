import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { Database } from "@/types/supabase";

export function createServerClientWrapper() {
  // cookies() may return sync or async depending on environment
  const cookieStorePromise = cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        async get(name: string) {
          const cookieStore = await cookieStorePromise;
          const cookie = cookieStore.get(name);
          return cookie?.value;
        },
        async set() {
          // Next.js App Router manages cookies outside Supabase
        },
        async remove() {
          // Same as above
        },
      },
    }
  );
}

export { createServerClientWrapper as createServerClient };











