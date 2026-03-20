import React, { useMemo, useState } from 'react';
import { MessageSquare, Send, Bot, User } from 'lucide-react';
import { apiClient } from '@/lms-project/frontend/src/lib/apiClient';
import { Button } from '../common/Button';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface VideoChatProps {
  videoId: string;
  videoTitle: string;
}

export const VideoChat: React.FC<VideoChatProps> = ({ videoId, videoTitle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Ask me anything about "${videoTitle}". I will answer using this lesson's content.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const conversationHistory = useMemo(() => messages.slice(1), [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    try {
      const { data } = await apiClient.post(`/chat/videos/${videoId}`, {
        message: trimmed,
        messages: conversationHistory,
      });

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: error.response?.data?.message || 'The AI tutor is not available right now.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-zinc-100">AI Lesson Chat</h2>
          <p className="text-sm text-zinc-500">Ask questions about the current lesson and get quick explanations.</p>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4 pr-2">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {message.role === 'assistant' && (
              <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-emerald-400" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === 'user'
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'bg-zinc-800 text-zinc-200 border border-zinc-700'
              }`}
            >
              {message.content}
            </div>
            {message.role === 'user' && (
              <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-zinc-300" />
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex flex-col sm:flex-row gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this lesson..."
          className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50"
        />
        <Button type="submit" disabled={isLoading} className="sm:w-auto">
          <Send className="w-4 h-4 mr-2" />
          {isLoading ? 'Thinking...' : 'Send'}
        </Button>
      </form>
    </div>
  );
};
