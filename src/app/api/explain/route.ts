import { NextRequest, NextResponse } from "next/server";

import { generateExplanation } from "@/lib/gemini";
import { saveExplanationHistory } from "@/lib/supabase/explanations";
import { createClient } from "@/lib/supabase/server";
import type { ExplainMode } from "@/types/explain";

interface ExplainRequestBody {
  text?: string;
  mode?: ExplainMode;
}

const VALID_MODES: ExplainMode[] = [
  "explain-like-im-15",
  "beginner",
  "technical",
  "bullet-summary",
];

export async function POST(request: NextRequest) {
  try {
    let body: ExplainRequestBody;

    try {
      body = (await request.json()) as ExplainRequestBody;
    } catch {
      return NextResponse.json(
        { error: "Request body must be valid JSON." },
        { status: 400 }
      );
    }

    const text = body.text?.trim();

    if (!text) {
      return NextResponse.json(
        { error: "Text is required." },
        { status: 400 }
      );
    }

    const mode = body.mode ?? "explain-like-im-15";

    if (!VALID_MODES.includes(mode)) {
      return NextResponse.json(
        { error: "Invalid explanation mode." },
        { status: 400 }
      );
    }

    const explanation = await generateExplanation(text, mode);

    let saved = false;

    try {
      const supabase = await createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const result = await saveExplanationHistory(supabase, {
          userId: user.id,
          question: text,
          response: explanation,
          mode,
        });
        saved = result.saved;
      }
    } catch (historyError) {
      console.error("Explanation history save skipped:", historyError);
    }

    return NextResponse.json({ explanation, saved });
  } catch (error) {
    console.error("Explain API error:", error);

    if (error instanceof Error && error.message === "GEMINI_API_KEY is not set") {
      return NextResponse.json(
        {
          error:
            "Server is missing GEMINI_API_KEY. Add it to your .env.local file.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to generate an explanation. Please try again." },
      { status: 500 }
    );
  }
}
