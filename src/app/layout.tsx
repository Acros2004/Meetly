import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meetly | Итоги встреч",
  description: "Краткое резюме встречи и список задач с цитатами из разговора.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="h-full">
      <body>{children}</body>
    </html>
  );
}
