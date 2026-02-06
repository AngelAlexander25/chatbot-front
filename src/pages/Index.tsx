import { useState, useRef, useEffect } from 'react';
import { Sparkles, MessageSquare, Globe } from 'lucide-react';
import { ChatMessage, Message } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { TypingIndicator } from '@/components/TypingIndicator';
import { StatusIndicator } from '@/components/StatusIndicator';
import { Button } from '@/components/ui/button';
import { askQuestion } from '@/lib/api';

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState<'es' | 'en'>('es');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await askQuestion(content, language);
      
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response.answer,
        tokens_used: response.tokens_used,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const t_error = translations[language];
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: t_error.error,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const translations = {
    es: {
      title: 'Chatbot Empresarial',
      subtitle: 'Asistente IA con documentos internos',
      mainQuestion: '¿En qué puedo ayudarte?',
      description: 'Soy tu asistente empresarial. Puedo responder preguntas basándome en tus documentos internos, Wikipedia, feeds RSS y más.',
      suggestions: [
        '¿Cuáles son las políticas de la empresa?',
        '¿Qué noticias hay sobre tecnología?',
        'Resume los últimos artículos cargados',
      ],
      error: 'Lo siento, hubo un error al procesar tu pregunta. Por favor, verifica que la API esté conectada e intenta de nuevo.',
    },
    en: {
      title: 'Corporate Chatbot',
      subtitle: 'AI Assistant with internal documents',
      mainQuestion: 'How can I help you?',
      description: 'I am your business assistant. I can answer questions based on your internal documents, Wikipedia, RSS feeds and more.',
      suggestions: [
        'What are the company policies?',
        'What is the latest tech news?',
        'Summarize the recent uploaded articles',
      ],
      error: 'Sorry, there was an error processing your question. Please verify that the API is connected and try again.',
    },
  };

  const t = translations[language];

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border/50 glass-panel">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-foreground">{t.title}</h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
            <Button
              size="sm"
              variant={language === 'es' ? 'default' : 'ghost'}
              onClick={() => setLanguage('es')}
              className="h-8 px-3 text-xs"
            >
              ES
            </Button>
            <Button
              size="sm"
              variant={language === 'en' ? 'default' : 'ghost'}
              onClick={() => setLanguage('en')}
              className="h-8 px-3 text-xs"
            >
              EN
            </Button>
          </div>
          <StatusIndicator />
        </div>
      </header>

      {/* Chat area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto p-4 sm:p-6">
        <div className="flex-1 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 mb-6">
                <MessageSquare className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-2xl font-bold gradient-text mb-3">
                {t.mainQuestion}
              </h2>
              <p className="text-muted-foreground max-w-md mb-8">
                {t.description}
              </p>
              
              <div className="grid gap-3 w-full max-w-lg">
                {t.suggestions.map((suggestion, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(suggestion)}
                    className="p-4 text-left rounded-xl glass-panel hover:bg-secondary/50 transition-colors group"
                  >
                    <span className="text-sm text-foreground/80 group-hover:text-foreground transition-colors">
                      {suggestion}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </main>

      {/* Input area */}
      <div className="p-4 sm:p-6 border-t border-border/50 glass-panel">
        <div className="max-w-3xl mx-auto">
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default Index;
