import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Three AI Agents",
  description: "ChatGPT, Gemini và Claude cùng phân tích và phản biện.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
