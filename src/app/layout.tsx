import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import Header from "./components/ui/Header";
import Providers from "./components/Providers";

export const metadata: Metadata = {
  title: "Tasks Next App",
  description: "For studying Next.js. Demo.",
  keywords: "next.js, next, study, demo app, test application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <Providers>
          <ThemeProvider>
            <div
              className="flex flex-col min-h-screen items-center bg-zinc-50 dark:bg-zinc-900
      font-sans"
            >
              <Header />
              <main className="flex h-full w-full max-w-3xl flex-col items-center py-10 px-5 sm:items-start">
                {children}
              </main>
            </div>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
