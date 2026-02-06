import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { checkHealth } from '@/lib/api';
import { cn } from '@/lib/utils';

export function StatusIndicator() {
  const [isOnline, setIsOnline] = useState<boolean | null>(null);

  useEffect(() => {
    const check = async () => {
      const status = await checkHealth();
      setIsOnline(status);
    };

    check();
    const interval = setInterval(check, 30000); // Check every 30s

    return () => clearInterval(interval);
  }, []);

  if (isOnline === null) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse" />
        <span className="text-xs">Conectando...</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center gap-2',
        isOnline ? 'text-accent' : 'text-destructive'
      )}
    >
      {isOnline ? (
        <>
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-accent animate-ping opacity-75" />
          </div>
          <Wifi className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">API Conectada</span>
        </>
      ) : (
        <>
          <div className="w-2 h-2 rounded-full bg-destructive" />
          <WifiOff className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">Sin conexión</span>
        </>
      )}
    </div>
  );
}
