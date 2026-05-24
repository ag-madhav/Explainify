"use client";

import { useState } from "react";

import { requestExplanation } from "@/lib/api/explain";
import type { ExplainMode } from "@/types/explain";

type ExplainStatus = "idle" | "loading" | "success" | "error";

export function useExplain() {
  const [inputText, setInputText] = useState("");
  const [mode, setMode] = useState<ExplainMode>("explain-like-im-15");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<ExplainStatus>("idle");

  const isLoading = status === "loading";
  const isEmpty = inputText.trim().length === 0;

  async function generate() {
    if (isEmpty || isLoading) return;

    setStatus("loading");
    setError("");
    setExplanation("");

    try {
      const result = await requestExplanation(inputText, mode);
      setExplanation(result);
      setStatus("success");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Could not reach the server. Check your connection and try again.";
      setError(message);
      setStatus("error");
    }
  }

  return {
    inputText,
    setInputText,
    mode,
    setMode,
    explanation,
    error,
    status,
    isLoading,
    isEmpty,
    generate,
  };
}
