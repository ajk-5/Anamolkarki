"use client";
import { useEffect, useState } from 'react';

interface Msg {
  id: string;
  subject: string;
  snippet: string;
}

export default function GmailMessagesPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/gmail/messages')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          setMessages(data.messages as Msg[]);
        } else {
          setError('Failed to load messages');
        }
      })
      .catch(() => setError('Failed to load messages'));
  }, []);

  return (
    <main className="portfolio-page max-w-4xl">
      <h1 className="portfolio-heading mb-4 text-slate-100">
        Gmail Messages
      </h1>
      {error && <p className="text-sm text-rose-200">{error}</p>}
      <ul className="space-y-3">
        {messages.map((m) => (
          <li key={m.id} className="portfolio-surface portfolio-content p-4">
            <p className="text-sm font-semibold text-slate-800">{m.subject}</p>
            <p className="text-sm text-slate-700">{m.snippet}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
