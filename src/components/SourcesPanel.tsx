import { useState } from 'react';
import { 
  BookOpen, 
  Rss, 
  Globe, 
  Newspaper, 
  Loader2, 
  Check,
  ChevronDown,
  Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { loadWikipedia, loadRSS, loadAPI, loadNews } from '@/lib/api';
import { toast } from 'sonner';

interface SourcesPanelProps {
  onSourceLoaded?: () => void;
}

export function SourcesPanel({ onSourceLoaded }: SourcesPanelProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const [wikiTopic, setWikiTopic] = useState('');
  const [rssUrl, setRssUrl] = useState('');
  const [apiUrl, setApiUrl] = useState('');

  const handleLoadWikipedia = async () => {
    if (!wikiTopic.trim()) return;
    setLoading('wikipedia');
    try {
      await loadWikipedia(wikiTopic);
      toast.success(`Wikipedia: "${wikiTopic}" cargado`);
      setWikiTopic('');
      onSourceLoaded?.();
    } catch (error) {
      toast.error('Error al cargar Wikipedia');
    } finally {
      setLoading(null);
    }
  };

  const handleLoadRSS = async () => {
    if (!rssUrl.trim()) return;
    setLoading('rss');
    try {
      await loadRSS(rssUrl);
      toast.success('Feed RSS cargado');
      setRssUrl('');
      onSourceLoaded?.();
    } catch (error) {
      toast.error('Error al cargar RSS');
    } finally {
      setLoading(null);
    }
  };

  const handleLoadAPI = async () => {
    if (!apiUrl.trim()) return;
    setLoading('api');
    try {
      await loadAPI(apiUrl);
      toast.success('API cargada');
      setApiUrl('');
      onSourceLoaded?.();
    } catch (error) {
      toast.error('Error al cargar API');
    } finally {
      setLoading(null);
    }
  };

  const handleLoadNews = async () => {
    setLoading('news');
    try {
      await loadNews();
      toast.success('Noticias cargadas');
      onSourceLoaded?.();
    } catch (error) {
      toast.error('Error al cargar noticias');
    } finally {
      setLoading(null);
    }
  };

  const sources = [
    {
      id: 'wikipedia',
      icon: BookOpen,
      title: 'Wikipedia',
      description: 'Cargar artículo por tema',
      content: (
        <div className="space-y-3">
          <div>
            <Label htmlFor="wiki-topic" className="text-xs text-muted-foreground">
              Tema
            </Label>
            <Input
              id="wiki-topic"
              value={wikiTopic}
              onChange={(e) => setWikiTopic(e.target.value)}
              placeholder="ej: Inteligencia Artificial"
              className="mt-1 bg-input border-border/50 text-sm"
            />
          </div>
          <Button
            onClick={handleLoadWikipedia}
            disabled={loading === 'wikipedia' || !wikiTopic.trim()}
            size="sm"
            className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
          >
            {loading === 'wikipedia' ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Check className="w-4 h-4 mr-2" />
            )}
            Cargar
          </Button>
        </div>
      ),
    },
    {
      id: 'rss',
      icon: Rss,
      title: 'Feed RSS',
      description: 'Importar noticias desde RSS',
      content: (
        <div className="space-y-3">
          <div>
            <Label htmlFor="rss-url" className="text-xs text-muted-foreground">
              URL del Feed
            </Label>
            <Input
              id="rss-url"
              value={rssUrl}
              onChange={(e) => setRssUrl(e.target.value)}
              placeholder="https://example.com/feed.xml"
              className="mt-1 bg-input border-border/50 text-sm"
            />
          </div>
          <Button
            onClick={handleLoadRSS}
            disabled={loading === 'rss' || !rssUrl.trim()}
            size="sm"
            className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
          >
            {loading === 'rss' ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Check className="w-4 h-4 mr-2" />
            )}
            Cargar
          </Button>
        </div>
      ),
    },
    {
      id: 'api',
      icon: Globe,
      title: 'API Pública',
      description: 'Conectar API externa',
      content: (
        <div className="space-y-3">
          <div>
            <Label htmlFor="api-url" className="text-xs text-muted-foreground">
              URL de la API
            </Label>
            <Input
              id="api-url"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              placeholder="https://api.example.com/data"
              className="mt-1 bg-input border-border/50 text-sm"
            />
          </div>
          <Button
            onClick={handleLoadAPI}
            disabled={loading === 'api' || !apiUrl.trim()}
            size="sm"
            className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
          >
            {loading === 'api' ? (
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
            ) : (
              <Check className="w-4 h-4 mr-2" />
            )}
            Cargar
          </Button>
        </div>
      ),
    },
    {
      id: 'news',
      icon: Newspaper,
      title: 'Noticias',
      description: 'Cargar noticias predefinidas',
      content: (
        <Button
          onClick={handleLoadNews}
          disabled={loading === 'news'}
          size="sm"
          className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
        >
          {loading === 'news' ? (
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
          ) : (
            <Newspaper className="w-4 h-4 mr-2" />
          )}
          Cargar Noticias
        </Button>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-foreground">Fuentes de Datos</h2>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Agrega conocimiento al chatbot
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {sources.map((source) => (
          <Collapsible key={source.id}>
            <CollapsibleTrigger asChild>
              <button
                className={cn(
                  'w-full flex items-center gap-3 p-3 rounded-xl',
                  'glass-panel hover:bg-secondary/50 transition-colors',
                  'group text-left'
                )}
              >
                <div className="p-2 rounded-lg bg-primary/10">
                  <source.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground">
                    {source.title}
                  </h3>
                  <p className="text-xs text-muted-foreground truncate">
                    {source.description}
                  </p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
              </button>
            </CollapsibleTrigger>
            <CollapsibleContent className="px-3 pb-3 pt-2">
              {source.content}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
