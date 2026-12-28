import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

export default function InstallButton() {
  const [prompt, setPrompt] = useState(null);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const install = () => {
    if (!prompt) return;
    prompt.prompt();
    prompt.userChoice.then(() => setPrompt(null));
  };

  if (!prompt) return null;

  return (
    <button
      type="button"
      onClick={install}
      className="inline-flex items-center gap-1.5 rounded-md bg-[#4C9AFF] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#101820] transition-opacity hover:opacity-90"
    >
      <Download className="h-3 w-3" />
      <span>Install</span>
    </button>
  );
}
