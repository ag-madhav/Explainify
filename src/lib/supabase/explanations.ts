import type { createClient } from "@/lib/supabase/server";
import type { ExplainMode } from "@/types/explain";

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

interface SaveExplanationParams {
  userId: string;
  question: string;
  response: string;
  mode: ExplainMode;
}

/**
 * Saves one explanation to public.explanation_history for the logged-in user.
 * RLS ensures user_id must match auth.uid().
 */
export async function saveExplanationHistory(
  supabase: SupabaseServerClient,
  params: SaveExplanationParams
) {
  const { error } = await supabase.from("explanation_history").insert({
    user_id: params.userId,
    question: params.question,
    response: params.response,
    mode: params.mode,
  });

  if (error) {
    console.error("Failed to save explanation history:", error.message);
    return { saved: false, error: error.message };
  }

  return { saved: true };
}
