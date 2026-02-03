"use client";

import { useState } from "react";
import MessageBubble from "./MessageBubble";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);


  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [
  ...messages,
  { role: "user", content: input },
];


    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();
const reply = data.choices?.[0]?.message?.content;

// intentional pause (600–900ms)
await new Promise((resolve) => setTimeout(resolve, 700));

setMessages([
  ...newMessages,
  {
    role: "assistant",
    content: reply || "Let’s pause here for a moment.",
  },
]);

setLoading(false);
setShowFeedback(true);

  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[70vh] border rounded-xl bg-[#faf9f6]">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m, i) => (
          <MessageBubble key={i} role={m.role} content={m.content} />
        ))}
        <div className="text-sm text-gray-400 italic">
    Thinking…
  </div>
      </div>

      <div className="border-t p-4 flex gap-2 bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What feels heavy right now?"
          className="flex-1 rounded-lg border px-4 py-2 focus:outline-none focus:ring"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 rounded-lg bg-gray-800 text-white"
        >
          Send
        </button>
      </div>
    </div>
  );
}
