import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SASHAKT — DNA.CORE Civic Triaging System",
  description: "Next-generation civic grievance triaging system powered by AI. Register, track, and resolve civic issues across Delhi NCR.",
  keywords: ["civic", "grievance", "Delhi", "triage", "government", "complaint"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[var(--bg-void)] text-white min-h-screen`}>
        <div className="ambient-glow" />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}