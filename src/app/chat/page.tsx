"use client";

import EmptyState from "@/components/chat/EmptyState";
import MessageList from "@/components/chat/MessageList";
import ErrorBanner from "@/components/chat/ErrorBanner";
import { ChatInput } from "@/components/chat/ChatInput";
import { useFakeChat } from "@/lib/useFakeChat";

export default function ChatPage() {
  const { messages, status, sendMessage, stop, retry } = useFakeChat();

  return (
    <>
      {messages.length === 0 ? (
        <EmptyState onPick={sendMessage} />
      ) : (
        <MessageList messages={messages} status={status} />
      )}
      {status === "error" && <ErrorBanner onRetry={retry} />}
      <ChatInput status={status} onSend={sendMessage} onStop={stop} />
    </>
  );
}
