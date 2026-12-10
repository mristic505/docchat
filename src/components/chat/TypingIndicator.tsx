"use client";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-lg bg-gray-200 px-4 py-2">
        <div className="flex gap-1">
          <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500" />
          <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 delay-100" />
          <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 delay-200" />
        </div>
      </div>
    </div>
  );
}
