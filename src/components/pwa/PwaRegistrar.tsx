"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { X } from "lucide-react";

function subscribeOnline(onStoreChange: () => void) {
  window.addEventListener("online", onStoreChange);
  window.addEventListener("offline", onStoreChange);
  return () => {
    window.removeEventListener("online", onStoreChange);
    window.removeEventListener("offline", onStoreChange);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getOnlineServerSnapshot() {
  return true;
}

function subscribeDisplayMode(onStoreChange: () => void) {
  const mql = window.matchMedia("(display-mode: standalone)");
  mql.addEventListener("change", onStoreChange);
  window.addEventListener("appinstalled", onStoreChange);
  return () => {
    mql.removeEventListener("change", onStoreChange);
    window.removeEventListener("appinstalled", onStoreChange);
  };
}

function getStandaloneSnapshot() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true
  );
}

function getStandaloneServerSnapshot() {
  return false;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaContextValue {
  canInstall: boolean;
  isStandalone: boolean;
  isOnline: boolean;
  promptInstall: () => Promise<"accepted" | "dismissed" | "manual">;
  showManualGuide: boolean;
  setShowManualGuide: (v: boolean) => void;
}

const PwaContext = createContext<PwaContextValue | null>(null);

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installedOverride, setInstalledOverride] = useState(false);
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getOnlineServerSnapshot
  );
  const detectedStandalone = useSyncExternalStore(
    subscribeDisplayMode,
    getStandaloneSnapshot,
    getStandaloneServerSnapshot
  );
  const isStandalone = detectedStandalone || installedOverride;
  const [showManualGuide, setShowManualGuide] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setInstalledOverride(true);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);

    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        navigator.serviceWorker
          .register("/sw.js")
          .then((reg) => reg.update().catch(() => {}))
          .catch(() => {
            // Silent in dev/preview if sw.js is absent
          });
      } else {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => {});
      }
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!showManualGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowManualGuide(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showManualGuide]);

  const promptInstall = async (): Promise<"accepted" | "dismissed" | "manual"> => {
    if (!deferredPrompt) {
      setShowManualGuide(true);
      return "manual";
    }
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    return outcome;
  };

  return (
    <PwaContext.Provider
      value={{
        canInstall: Boolean(deferredPrompt),
        isStandalone,
        isOnline,
        promptInstall,
        showManualGuide,
        setShowManualGuide,
      }}
    >
      {children}
      {showManualGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setShowManualGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3
                id="pwa-install-guide-title"
                className="text-base font-extrabold leading-snug text-slate-900"
              >
                फोनवर ॲप इन्स्टॉल कसे करावे? / How to Install
              </h3>
              <button
                type="button"
                aria-label="Close install guide"
                onClick={() => setShowManualGuide(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-[background-color,color,transform] duration-150 hover:bg-slate-100 hover:text-slate-900 active:scale-[0.97] cursor-pointer touch-manipulation"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 list-decimal pl-5">
              <li>
                <strong className="text-slate-900">Android (Chrome):</strong> उजव्या कोपऱ्यातील{" "}
                <span className="font-semibold text-slate-900">⋮ (Menu)</span>{" "}
                दाबा आणि{" "}
                <span className="font-semibold text-brand-action">
                  &ldquo;Install app&rdquo; / &ldquo;Add to Home screen&rdquo;
                </span>{" "}
                निवडा.
              </li>
              <li>
                <strong className="text-slate-900">iPhone (Safari):</strong> Share आयकॉन दाबा आणि{" "}
                <span className="font-semibold text-brand-action">
                  &ldquo;Add to Home Screen&rdquo;
                </span>{" "}
                निवडा.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowManualGuide(false)}
              className="mt-4 min-h-11 w-full rounded-xl bg-brand-action py-2.5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand active:scale-[0.97] cursor-pointer touch-manipulation"
            >
              समजले / Got it
            </button>
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}

export function usePwaInstall() {
  const ctx = useContext(PwaContext);
  if (!ctx) {
    throw new Error("usePwaInstall must be used inside PwaProvider");
  }
  return ctx;
}
