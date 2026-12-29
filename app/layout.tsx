import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Project Layout",
  description:
    "Next.js 16 starter with PostgreSQL, Drizzle ORM, Better Auth, Tailwind CSS v4 and shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: reads localStorage and sets .dark on <html> to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`,
          }}
        />
      </head>
      <body className="bg-background text-foreground min-h-dvh antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
