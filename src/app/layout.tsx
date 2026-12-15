import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-atkinson",
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-base leading-relaxed">
        <header className="mx-auto w-full max-w-2xl px-4 pt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-lg font-bold text-accent"
          >
            StudySprint
          </Link>
        </header>
        <div className="flex-1">{children}</div>
        <footer className="mx-auto w-full max-w-2xl px-4 py-6 text-sm text-muted">
          StudySprint is a public demo. All visitors share the same decks and
          cards, so please don&apos;t enter any personal or sensitive
          information.
        </footer>
      </body>
    </html>
  );
}
