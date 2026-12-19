import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { DemoStateProvider } from "@/lib/demo-state";
import { AuthProvider } from "@/lib/auth-context";
import { ProgressProvider } from "@/lib/progress-store";
import { ProgressSyncProvider } from "@/lib/progress-sync";
import { PwaProvider } from "@/components/pwa/PwaRegistrar";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-latin",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Spardha3D — Interactive 3D Ankganit & Buddhimatta for MPSC & Bharti",
  description:
    "Interactive 3D Learning PWA for Maharashtra Police Bharti, Talathi / Saralseva & MPSC Combine (Ankganit + Reasoning) in Marathi & English.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Spardha3D",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      className={`${plusJakarta.variable} ${notoDevanagari.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-paper text-ink font-sans"
        suppressHydrationWarning
      >
        <LanguageProvider>
          <DemoStateProvider>
            <AuthProvider>
              <ProgressProvider>
                <ProgressSyncProvider>
                  <PwaProvider>{children}</PwaProvider>
                </ProgressSyncProvider>
              </ProgressProvider>
            </AuthProvider>
          </DemoStateProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
