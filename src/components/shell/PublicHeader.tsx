"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { SpardhaLogo } from "@/components/ui/SpardhaLogo";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";

export function PublicHeader() {
  const { isStandalone, promptInstall } = usePwaInstall();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-4">
        <Link
          href="/"
          className="flex items-center gap-2 min-w-0 notranslate"
          translate="no"
        >
          <SpardhaLogo className="h-8 w-8 sm:h-9 sm:w-9" />
          <div className="leading-tight min-w-0">
            <span className="block truncate text-sm sm:text-base font-extrabold tracking-tight text-ink">
              Spardha3D
            </span>
            <span className="hidden sm:block text-[10px] font-semibold text-slate-500">
              MPSC • Police • Saralseva
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageSwitcher compact />
          {!isStandalone && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void promptInstall()}
              aria-label="Install Spardha3D app"
              title="Install App"
              className="px-2.5 sm:px-3"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Install</span>
            </Button>
          )}
          <Link href="/home" className="notranslate" translate="no">
            <Button size="sm" className="whitespace-nowrap px-3 sm:px-3.5">
              Open App
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
