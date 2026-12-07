import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import StoreProvider from "./StoreProvider";
import "./globals.css";


const manrope = localFont({
  src: "../fonts/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TaskFlow",
    template: "%s | TaskFlow",
  },
  description:
    "A typed Next.js 16 mini project: a Redux Toolkit task tracker and a cached posts reader.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        
        <StoreProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
            {children}
          </main>
          <footer className="border-t border-line py-6 text-center text-sm text-muted">
            Built with Next.js 16, TypeScript, Redux Toolkit and Tailwind CSS.
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
