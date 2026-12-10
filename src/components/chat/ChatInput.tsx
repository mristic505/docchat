"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import type { ChatStatus } from "@/lib/schemas";

const MAX_HEIGHT = 144; // oko 6 redova pri line-height 24px

type ChatInputProps = {
  status: ChatStatus;
  onSend: (text: string) => void;
  onStop: () => void;
};

export function ChatInput({ status, onSend, onStop }: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputId = useId();

  const isStreaming = status === "streaming";
  const isSubmitted = status === "submitted";
  const canSend = status === "ready" && value.trim().length > 0;

  // Auto-visina: textarea raste sa tekstom do MAX_HEIGHT, posle toga se skroluje.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
    el.style.overflowY = el.scrollHeight > MAX_HEIGHT ? "auto" : "hidden";
  }, [value]);

  // Kad je odgovor gotov (ili prekinut), fokus se vraća u polje.
  useEffect(() => {
    if (status === "ready") textareaRef.current?.focus();
  }, [status]);

  function submit() {
    if (!canSend) return;
    onSend(value);
    setValue("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isStreaming) {
      onStop();
      return;
    }
    submit();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter šalje, Shift+Enter pravi novi red.
    // isComposing: ne šalji dok korisnik kuca preko IME tastature.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  }

  const buttonLabel = isStreaming ? "Stop" : "Pošalji";
  const buttonDisabled = isSubmitted || (!isStreaming && !canSend);

  return (
    <form onSubmit={handleSubmit} className="border-t border-gray-200 p-4">
      <div className="flex items-end gap-2 rounded-xl border border-gray-300 bg-white p-2 focus-within:border-blue-500">
        <label htmlFor={inputId} className="sr-only">
          Postavi pitanje o dokumentima
        </label>
        <textarea
          id={inputId}
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Postavi pitanje o dokumentima…"
          className="flex-1 resize-none bg-transparent px-2 py-1.5 leading-6 outline-none"
        />
        <button
          type="submit"
          disabled={buttonDisabled}
          aria-label={isStreaming ? "Zaustavi odgovor" : "Pošalji poruku"}
          className={
            isStreaming
              ? "rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
              : "rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
          }
        >
          {buttonLabel}
        </button>
      </div>
      <p className="mt-1.5 px-1 text-xs text-gray-500">Enter šalje · Shift+Enter novi red</p>
    </form>
  );
}
