'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Download, X } from 'lucide-react';
import { useServiceWorker } from '@/hooks/use-service-worker';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function InstallPrompt() {
  const { canInstall, installPWA } = useServiceWorker();

  // Initialize dismissed state from localStorage - only on client side
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;
    const dismissedPrompt = localStorage.getItem('pwa-install-dismissed');
    return dismissedPrompt && Date.now() - parseInt(dismissedPrompt) < 24 * 60 * 60 * 1000;
  });

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
  };

  const handleInstall = async () => {
    await installPWA();
    setDismissed(true);
  };

  if (!canInstall || dismissed) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      <div className="rounded-lg border bg-background p-4 shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="text-sm font-semibold">Install Chama Wallet</h4>
            <p className="text-xs text-muted-foreground mt-1">
              Get the full app experience with offline access and push notifications.
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 ml-2"
            onClick={handleDismiss}
            aria-label="Dismiss"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>

        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1" onClick={handleInstall}>
            <Download className="mr-1 h-3 w-3" />
            Install
          </Button>
          <Button variant="outline" size="sm" onClick={handleDismiss}>
            Later
          </Button>
        </div>
      </div>
    </div>
  );
}

// Hook to check if app is installed
export function usePWAStatus() {
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if running in standalone mode (PWA installed)
    const checkInstallStatus = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      const isInWebAppiOS = (window.navigator as { standalone?: boolean }).standalone === true;
      setIsInstalled(isStandalone || isInWebAppiOS);
    };

    checkInstallStatus();

    // Listen for changes (in case user installs/uninstalls)
    window.matchMedia('(display-mode: standalone)').addListener(checkInstallStatus);

    return () => {
      window.matchMedia('(display-mode: standalone)').removeListener(checkInstallStatus);
    };
  }, []);

  return { isInstalled };
}
