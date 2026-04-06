import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Wealthify",
  description: "One stop Finance Platform",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <link rel="icon" href="/logo-sm.png" sizes="any" />
        </head>
        <body className={`${inter.className}`}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster richColors />

          <footer className="bg-white py-10 border-t">
  <div className="container mx-auto px-4">
    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-lg font-bold tracking-tighter text-blue-600">
        WEALTHIFY
      </div>
      <div className="flex gap-6 text-sm text-gray-500">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>Contact Support</span>
      </div>
      <div className="text-sm text-gray-400">
        © 2026 Wealthify Inc.
      </div>
    </div>
  </div>
</footer>
        </body>
      </html>
    </ClerkProvider>
  );
}