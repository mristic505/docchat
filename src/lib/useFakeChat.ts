"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatStatus, Message } from "./schemas";

const FAKE_ANSWER =
  "Prema dokumentu ugovor.pdf, rok za isporuku je 15. mart [1]. " +
  "Kašnjenje se naplaćuje 0,5% po danu [2].";

export function useFakeChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");

  // Refovi za tajmere koji se koriste za simulaciju odgovora asistenta
  // TODO: Nauciti kako pravilno koristiti tajmere u React-u i očistiti ih pri unmountu
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    if (timeout.current) clearTimeout(timeout.current);
    if (interval.current) clearInterval(interval.current);
    timeout.current = null;
    interval.current = null;
  }, []);

  useEffect(() => clearTimers, [clearTimers]); // čišćenje pri unmountu

  const respond = useCallback(() => {
    setStatus("submitted");

    timeout.current = setTimeout(() => {
      if (Math.random() < 0.1) {
        setStatus("error");
        return;
      }

      const id = crypto.randomUUID(); // generiše jedinstveni ID za poruku asistenta

      setMessages((m) => [...m, { id, role: "assistant", content: "", createdAt: new Date() }]);
      setStatus("streaming");

      const words = FAKE_ANSWER.split(" ");
      let i = 0;
      interval.current = setInterval(() => {
        i++;
        const content = words.slice(0, i).join(" ");
        setMessages((m) => m.map((msg) => (msg.id === id ? { ...msg, content } : msg)));
        if (i >= words.length) {
          clearTimers();
          setStatus("ready");
        }
      }, 30);
    }, 600);
  }, [clearTimers]);

  const sendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || status !== "ready") return;
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "user", content: trimmed, createdAt: new Date() },
      ]);
      respond();
    },
    [status, respond],
  );

  const stop = useCallback(() => {
    clearTimers();
    setStatus("ready"); // delimičan odgovor ostaje, kao u pravom chatu
  }, [clearTimers]);

  const retry = useCallback(() => {
    if (status === "error") respond();
  }, [status, respond]);

  const reset = useCallback(() => {
    clearTimers();
    setMessages([]);
    setStatus("ready");
  }, [clearTimers]);

  return { messages, status, sendMessage, stop, retry, reset };
}
