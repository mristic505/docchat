"use client";

import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { ChatStatus, Message } from "@/lib/schemas";

export default function MessageList({
  messages,
  status,
}: {
  messages: Message[];
  status: ChatStatus;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [stickToBottom, setStickToBottom] = useState(true);

  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setStickToBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 40);
  }

  useEffect(() => {
    const el = ref.current;
    if (el && stickToBottom) el.scrollTop = el.scrollHeight;
  }, [messages, stickToBottom]);

  return (
    <div
      ref={ref}
      onScroll={onScroll}
      className="flex-1 overflow-y-auto p-4"
      aria-live="polite"
      aria-busy={status === "streaming"}
    >
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} />
      ))}
      {status === "submitted" && <TypingIndicator />}
    </div>
  );
}
