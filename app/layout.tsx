import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Body Shaming Detector | IndoBERT Sentiment Analysis",
  description:
    "Deteksi komentar body shaming berbahasa Indonesia secara real-time menggunakan model IndoBERT dengan akurasi 99.50%. Platform analisis sentimen untuk riset NLP.",
  keywords: [
    "body shaming",
    "sentiment analysis",
    "IndoBERT",
    "NLP",
    "Indonesia",
    "deteksi body shaming",
    "machine learning",
  ],
  authors: [{ name: "Skripsi Project" }],
  openGraph: {
    title: "Body Shaming Detector — IndoBERT",
    description: "Deteksi body shaming berbahasa Indonesia dengan akurasi 99.50%",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-brutal-cream text-brutal-black min-h-screen">
        {children}
      </body>
    </html>
  );
}
