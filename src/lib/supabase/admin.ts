import { createClient } from "@supabase/supabase-js";

import { getAdminSupabaseEnv } from "@/lib/supabase/env";

export function createSupabaseAdminClient() {
  const env = getAdminSupabaseEnv();
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });
}
