import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-gray-200 px-4 py-4 text-center text-sm text-gray-600">
          StudySprint is a public demo. All visitors share the same decks and
          cards, so please don&apos;t enter any personal or sensitive
          information.
        </footer>
      </body>
    </html>
  );
}
