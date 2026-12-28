import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function InstallButton({ fullWidth = false, className = '' }) {
  const [prompt, setPrompt] = useState(() => window.__deferredInstallPrompt || null);
  const [isInstalled, setIsInstalled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true
      : false
  );

  useEffect(() => {
    const syncPrompt = () => {
      setPrompt(window.__deferredInstallPrompt || null);
    };
    const handleInstalled = () => {
      setPrompt(null);
      setIsInstalled(true);
    };

    syncPrompt();
    window.addEventListener('pwa-prompt-ready', syncPrompt);
    window.addEventListener('pwa-installed', handleInstalled);
    window.addEventListener('beforeinstallprompt', syncPrompt);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('pwa-prompt-ready', syncPrompt);
      window.removeEventListener('pwa-installed', handleInstalled);
      window.removeEventListener('beforeinstallprompt', syncPrompt);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const install = async () => {
    const deferred = prompt || window.__deferredInstallPrompt;
    if (!deferred) return;
    deferred.prompt();
    try {
      const choice = await deferred.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
    } finally {
      window.__deferredInstallPrompt = null;
      setPrompt(null);
    }
  };

  if (isInstalled || !prompt) return null;

  return (
    <button
      type="button"
      onClick={install}
      data-cursor="Install"
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#4C9AFF] font-mono font-semibold text-[#101820] transition-colors hover:bg-[#66AAFF] touch-manipulation ${
        fullWidth ? 'w-full px-4 py-3 text-sm' : 'px-3 py-1.5 text-[11px]'
      } ${className}`}
    >
      <Download className={fullWidth ? 'h-4 w-4' : 'h-3 w-3'} />
      <span>{fullWidth ? 'Install App' : 'Install'}</span>
    </button>
  );
}
