import { useEffect, useState } from "react";

export default function InstallButton() {
  const [prompt, setPrompt] = useState(null);

  // Listen for the beforeinstallprompt event and store it for later use
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault(); // Prevent default mini‑infobar
      setPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const install = () => {
    if (!prompt) return;
    prompt.prompt(); // Show native install prompt
    // After user decides, clear the saved prompt
    prompt.userChoice.then(() => setPrompt(null));
  };

  return (
    <button
      onClick={install}
      disabled={!prompt}
      className="flex items-center gap-1 text-sm font-medium text-primary bg-primary-container text-on-primary px-3 py-1 rounded-md hover:opacity-90 transition disabled:opacity-50"
    >
      <span className="material-symbols-outlined text-base">download</span>
      Install
    </button>
  );
}
