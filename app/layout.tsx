import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HardwareHack ’27 | IEEE at Northwestern",
  description: "A two-day, on-campus hardware hackathon at Northwestern University, January 16–17, 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
