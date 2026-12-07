import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

/**
 * "Save as app" hint for the homepage.
 *
 * Renders ONLY when the browser fires `beforeinstallprompt` (Chromium on
 * Android/desktop with a valid manifest). On every other browser it renders
 * nothing, so users never see a dead install button. No service worker is
 * registered anywhere — this is purely the manifest + native prompt flow.
 */
export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const onInstalled = () => setDeferredPrompt(null);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!deferredPrompt || dismissed) return null;

  const handleInstall = async () => {
    try {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
    } catch (error) {
      // Prompt dismissed or unavailable — just hide the banner.
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 dark:border-emerald-900 dark:bg-emerald-950/50">
      <div className="flex items-center gap-3">
        <Download className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
        <div className="text-sm">
          <strong className="text-slate-900 dark:text-white">Exam Practice ko app ki tarah save karo:</strong>{" "}
          <span className="text-slate-700 dark:text-slate-300">
            Home screen se ek tap me khulega — roz ka quiz aur mock test turant milega, bina dhundhe.
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={handleInstall} className="btn-primary !py-2 !text-xs">
          📲 App ki tarah save karo
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Band karo"
          className="rounded-full p-1.5 text-slate-500 transition hover:bg-emerald-100 dark:hover:bg-emerald-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
