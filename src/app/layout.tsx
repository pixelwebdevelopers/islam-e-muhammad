import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getHadithBooks } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Islamic Muhammad — Al-Quran & Al-Hadees | islamemuhammad.com",
  description:
    "Read, listen, and search the Holy Quran and authentic Hadith collections in Arabic, Urdu, and English on Islamic Muhammad (islamemuhammad.com).",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const books = await getHadithBooks();

  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <ThemeProvider>
          <Navbar books={books} />
          <main className="flex-1">{children}</main>
          <Footer books={books} />
        </ThemeProvider>
      </body>
    </html>
  );
}
