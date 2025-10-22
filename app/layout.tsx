import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { BottomNav } from "@/components/bottom-nav";
import { PhoneSimulator } from "@/components/phone-simulator";

export const metadata: Metadata = {
  title: "Serenity 🌙",
  description: "Prends soin de ta santé mentale avec douceur",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-dvh bg-gray-900 flex items-center justify-center p-4">
        <ThemeProvider>
          <PhoneSimulator>
            <main className="relative px-4 pt-4 pb-24 max-w-xl mx-auto">{children}</main>
            <BottomNav embedded />
          </PhoneSimulator>
        </ThemeProvider>
      </body>
    </html>
  );
}

