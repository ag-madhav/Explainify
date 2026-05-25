/**
 * Database types for Supabase.
 *
 * After creating tables in Supabase, generate types with:
 *   npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/types/database.ts
 *
 * Or use the Supabase Dashboard → Project Settings → API → Generate types.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

import type { ExplainMode } from "@/types/explain";

/** Profile row — matches public.profiles */
export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

/** Explanation history row — matches public.explanation_history */
export interface ExplanationHistoryRow {
  id: string;
  user_id: string;
  question: string;
  response: string;
  mode: ExplainMode;
  created_at: string;
}

/**
 * Placeholder Database shape until you run codegen.
 * Replace with generated types from Supabase CLI.
 */
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at" | "updated_at"> & {
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Profile>;
      };
      explanation_history: {
        Row: ExplanationHistoryRow;
        Insert: {
          user_id: string;
          question: string;
          response: string;
          mode: ExplainMode;
          id?: string;
          created_at?: string;
        };
        Update: Partial<
          Pick<ExplanationHistoryRow, "question" | "response" | "mode">
        >;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
