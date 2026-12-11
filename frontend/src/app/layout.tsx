import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow — Warm Earth Productivity",
  description: "A warm, grounded productivity and task-management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-light-background text-light-on-background font-body antialiased">
        {children}
      </body>
    </html>
  );
}
