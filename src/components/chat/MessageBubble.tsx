"use client";

import type { ReactNode } from "react";
import type { Message } from "@/lib/schemas";

type MessageBubbleProps = {
  message: Message;
  /** true samo za AI poruku koja upravo stiže */
  isStreaming?: boolean;
};

const CITATION_SPLIT = /(\[\d+\])/; // grupa u zagradama: split zadržava citate kao zasebne delove
const CITATION_MATCH = /^\[(\d+)\]$/;

const timeFormat = new Intl.DateTimeFormat("sr-Latn-RS", {
  hour: "2-digit",
  minute: "2-digit",
});

function renderContent(content: string): ReactNode[] {
  return content.split(CITATION_SPLIT).map((part, i) => {
    const match = CITATION_MATCH.exec(part);
    if (!match) return part;

    const n = match[1];
    return (
      <span
        key={i}
        title={`Izvor ${n}`}
        className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded bg-blue-100 px-1 align-text-top text-xs font-medium text-blue-800"
      >
        <span className="sr-only">izvor </span>
        {n}
      </span>
    );
  });
}

export default function MessageBubble({ message, isStreaming = false }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const author = isUser ? "Ti" : "DocChat";

  return (
    <article
      aria-label={`Poruka: ${author}`}
      className={`flex flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}
    >
      <div
        className={
          isUser
            ? "max-w-[85%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-2.5 text-white"
            : "max-w-[85%] rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2.5 text-gray-900"
        }
      >
        <p className="leading-6 break-words whitespace-pre-wrap">
          {isUser ? message.content : renderContent(message.content)}
          {isStreaming && (
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-gray-500 align-middle"
            />
          )}
        </p>
      </div>

      <span className="px-1 text-xs text-gray-500">
        {author} ·{" "}
        <time dateTime={message.createdAt.toISOString()}>
          {timeFormat.format(message.createdAt)}
        </time>
      </span>
    </article>
  );
}
