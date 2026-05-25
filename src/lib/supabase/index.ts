/**
 * Supabase utilities — import from here or from specific files.
 *
 * Client Components:  import { createClient } from "@/lib/supabase/client"
 * Server code:        import { createClient } from "@/lib/supabase/server"
 * Auth actions:       import { signInWithGoogle, signInWithEmail } from "@/lib/supabase/auth"
 */

export { createClient as createBrowserClient } from "@/lib/supabase/client";
export { createClient as createServerClient } from "@/lib/supabase/server";
export {
  getAuthCallbackUrl,
  signInWithGoogle,
  signInWithEmail,
  signUpWithEmail,
  signOut,
} from "@/lib/supabase/auth";
export { saveExplanationHistory } from "@/lib/supabase/explanations";
