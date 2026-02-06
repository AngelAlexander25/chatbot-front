import { useState, useRef, useEffect } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  disabled?: boolean;
}

export function ChatInput({ onSend, isLoading, disabled }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="glass-panel rounded-2xl p-2 glow-border transition-shadow focus-within:shadow-[0_0_60px_hsl(199_89%_48%/0.4)]">
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu pregunta..."
            disabled={isLoading || disabled}
            rows={1}
            className={cn(
              'flex-1 bg-transparent resize-none border-0 outline-none',
              'text-foreground placeholder:text-muted-foreground',
              'px-4 py-3 text-sm leading-relaxed',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'max-h-[150px]'
            )}
          />
          
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isLoading || disabled}
            className={cn(
              'h-11 w-11 rounded-xl shrink-0',
              'bg-gradient-to-r from-primary to-accent',
              'hover:opacity-90 transition-all',
              'disabled:opacity-40 disabled:cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
      
      <p className="text-center text-[11px] text-muted-foreground mt-2">
        Presiona Enter para enviar, Shift+Enter para nueva línea
      </p>
    </form>
  );
}
