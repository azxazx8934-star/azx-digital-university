import type { Metadata, Viewport } from "next";
import "./globals.css";
import { BottomNav, MobileHeader, Sidebar } from "@/components/Nav";
import { ServiceWorker } from "@/components/ServiceWorker";
import { themeInitScript } from "@/components/Theme";

export const metadata: Metadata = {
  title: { default: "AZX DIGITAL UNIVERSITY", template: "%s · AZX University" },
  description: "Apprendre. Construire. Maîtriser. — l'école numérique personnelle d'Azx.",
  applicationName: "AZX University",
  appleWebApp: { capable: true, title: "AZX University", statusBarStyle: "black-translucent" },
  icons: { icon: "/icons/icon-192.png", apple: "/icons/icon-192.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <div className="flex min-h-dvh">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <MobileHeader />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-28 md:px-8 md:pb-12">{children}</main>
          </div>
        </div>
        <BottomNav />
        <ServiceWorker />
      </body>
    </html>
  );
}
