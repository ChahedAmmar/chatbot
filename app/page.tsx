'use client';

import type { ModelMessage } from 'ai';
import { useState, useRef, useEffect } from 'react';

export default function Page() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ModelMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-2xl shadow-lg rounded-2xl bg-white flex flex-col h-[80vh] border border-gray-200 overflow-hidden">
        
        <div className="p-6 border-b border-gray-200 bg-white">
          <h1 className="text-2xl font-semibold text-gray-800">Chat with AI</h1>
          <p className="text-sm text-gray-500 mt-1">
            Ask anything and get instant responses.
          </p>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="text-sm font-bold align-middle text-gray-500 mb-4">
            {messages.length === 0 && "Welcome start the conversation by typing what's on your mind!"}
          </div>
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`p-4 rounded-lg text-sm whitespace-pre-wrap shadow-sm ${
                message.role === 'user'
                  ? 'bg-blue-100 text-blue-900 self-end ml-auto max-w-[80%]'
                  : 'bg-gray-100 text-gray-800 self-start mr-auto max-w-[80%]'
              }`}
            >
              {typeof message.content === 'string'
                ? message.content
                : message.content
                    .filter(part => part.type === 'text')
                    .map((part, i) => <div key={i}>{part.text}</div>)}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>


    
        <div className="p-4 border-t border-gray-200 bg-white">
          <input
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Type your message and press Enter..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={async e => {
              if (e.key === 'Enter' && input.trim() !== '') {
                setMessages(current => [
                  ...current,
                  { role: 'user', content: input },
                ]);

                const response = await fetch('/api/chat', {
                  method: 'POST',
                  body: JSON.stringify({
                    messages: [...messages, { role: 'user', content: input }],
                  }),
                });

                const { messages: newMessages } = await response.json();

                setMessages(current => [...current, ...newMessages]);
                setInput('');
              }
            }}
          />
        </div>
        
      </div>
    </div>
  );
}
