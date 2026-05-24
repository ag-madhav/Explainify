"use client";

import { ExplanationResult } from "@/components/ExplanationResult";
import { GenerateButton } from "@/components/GenerateButton";
import { LoadingState } from "@/components/LoadingState";
import { ModeSelect } from "@/components/ModeSelect";
import { TextAreaInput } from "@/components/TextAreaInput";
import { useExplain } from "@/hooks/useExplain";

export function ExplainForm() {
  const {
    inputText,
    setInputText,
    mode,
    setMode,
    explanation,
    error,
    isLoading,
    isEmpty,
    generate,
  } = useExplain();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    void generate();
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-zinc-800/80 bg-zinc-900/40 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-8"
      >
        <TextAreaInput
          value={inputText}
          onChange={setInputText}
          disabled={isLoading}
        />

        <div className="mt-5 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
          <ModeSelect
            value={mode}
            onChange={setMode}
            disabled={isLoading}
          />
          <GenerateButton
            type="submit"
            disabled={isEmpty}
            isLoading={isLoading}
          />
        </div>

        {error && (
          <p
            className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            role="alert"
          >
            {error}
          </p>
        )}

        {isLoading && <LoadingState />}

        {!isLoading && explanation && (
          <ExplanationResult explanation={explanation} />
        )}
      </form>
    </div>
  );
}
