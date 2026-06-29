import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Wonder Woman",
  description: "Untuk perempuan yang selalu kuat, baik, dan special. Website ini adalah sebuah surat sederhana yang berisi rasa terima kasih, doa, kenangan, dan semua perasaan yang tidak selalu bisa kuucapkan secara langsung.",
  openGraph: {
    title: "My Wonder Woman",
    description: "Sebuah surat untuk Wonder Womanku, perempuan yang telah mengisi hidupku dengan banyak kenangan, pelajaran, dan kebahagiaan.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
