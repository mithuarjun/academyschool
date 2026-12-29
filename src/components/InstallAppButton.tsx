import { Download, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function InstallAppButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      Capacitor?: { isNativePlatform?: () => boolean };
      navigator: Navigator & { standalone?: boolean };
    };
    const isNativeCapacitor = Boolean(win.Capacitor?.isNativePlatform?.());
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      win.navigator.standalone === true;
    if (isNativeCapacitor || isStandalone) {
      setInstalled(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowGuide(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  if (installed) return null;

  const handleClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-500"
        title="Install MyExam on your phone home screen"
      >
        <Download className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Install App</span>
        <span className="sm:hidden">Install</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt="Academy School logo"
                  className="h-10 w-10 rounded-xl bg-white object-contain p-0.5 shadow-xs ring-1 ring-slate-200"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900">Install Academy School</h3>
                  <p className="text-xs text-slate-500">Works 100% offline like a native app</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-slate-700">
              <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-3.5">
                <div className="flex items-center gap-2 font-semibold text-blue-900">
                  <Smartphone className="h-4 w-4 text-blue-600" />
                  Android (Chrome)
                </div>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-xs text-slate-700">
                  <li>Open this app URL in Chrome on your phone.</li>
                  <li>Tap the <strong>⋮ Menu</strong> (top-right).</li>
                  <li>Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li>
                  <li>Confirm <strong>Install</strong> — the Learning Hub icon appears on your home screen!</li>
                </ol>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="font-semibold text-slate-900">iPhone / iPad (Safari)</div>
                <ol className="mt-2 list-inside list-decimal space-y-1 text-xs text-slate-700">
                  <li>Open this app URL in <strong>Safari</strong>.</li>
                  <li>Tap the <strong>Share</strong> icon (square with arrow up).</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                  <li>Tap <strong>Add</strong>.</li>
                </ol>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
