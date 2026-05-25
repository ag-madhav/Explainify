import { createClient } from "@/lib/supabase/server";

/**
 * Returns the logged-in user in Server Components or Route Handlers.
 * Returns null if not signed in.
 */
export async function getUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
}
