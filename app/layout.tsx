import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mina Amenomiya | Web Designer Portfolio",
  description: "想いを大切に、伝わるWebサイトを丁寧につくる、Mina Amenomiyaのポートフォリオ。",
  manifest: "/site.webmanifest?v=20260821",
  icons: {
    icon: [
      { url: "/favicon.ico?v=20260821", sizes: "any" },
      { url: "/favicon-16x16.png?v=20260821", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=20260821", sizes: "32x32", type: "image/png" },
    ],
    shortcut: ["/favicon.ico?v=20260821"],
    apple: [{ url: "/apple-touch-icon.png?v=20260821", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ja"><body>{children}</body></html>;
}
