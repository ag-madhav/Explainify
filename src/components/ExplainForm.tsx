"use client";

import { ExamplePrompts } from "@/components/ExamplePrompts";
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
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="glass-panel rounded-3xl p-5 sm:p-8"
      >
        <TextAreaInput
          value={inputText}
          onChange={setInputText}
          disabled={isLoading}
        />

        <div className="mt-4">
          <ExamplePrompts onSelect={setInputText} disabled={isLoading} />
        </div>

        <div className="mt-7">
          <ModeSelect
            value={mode}
            onChange={setMode}
            disabled={isLoading}
          />
        </div>

        <div className="mt-7">
          <GenerateButton
            type="submit"
            disabled={isEmpty}
            isLoading={isLoading}
          />
        </div>

        {error && (
          <p
            className="animate-fade-in-up mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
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
