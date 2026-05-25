import { createClient } from "@/lib/supabase/client";

/** Where users land after Google OAuth (must match Supabase redirect URLs). */
export function getAuthCallbackUrl() {
  if (typeof window === "undefined") {
    return "/auth/callback";
  }
  return `${window.location.origin}/auth/callback`;
}

/**
 * Google sign-in (OAuth).
 * Enable Google in Supabase Dashboard → Authentication → Providers.
 */
export async function signInWithGoogle() {
  const supabase = createClient();

  return supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: getAuthCallbackUrl(),
    },
  });
}

/**
 * Email + password sign-in.
 * Enable Email provider in Supabase Dashboard → Authentication → Providers.
 */
export async function signInWithEmail(email: string, password: string) {
  const supabase = createClient();

  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

/**
 * Email + password sign-up.
 * Confirm email settings in Supabase Dashboard if you require verification.
 */
export async function signUpWithEmail(email: string, password: string) {
  const supabase = createClient();

  return supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: getAuthCallbackUrl(),
    },
  });
}

/** Sign out the current user. */
export async function signOut() {
  const supabase = createClient();

  return supabase.auth.signOut();
}
