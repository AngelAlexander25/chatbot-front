import { Bot } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-4 animate-fade-in">
      <div className="flex-shrink-0 w-10 h-10 rounded-xl glass-panel flex items-center justify-center">
        <Bot className="w-5 h-5 text-primary" />
      </div>

      <div className="chat-bubble-bot rounded-2xl px-5 py-4">
        <div className="typing-indicator flex gap-1.5">
          <span className="w-2 h-2 bg-primary rounded-full" />
          <span className="w-2 h-2 bg-primary rounded-full" />
          <span className="w-2 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </div>
  );
}
