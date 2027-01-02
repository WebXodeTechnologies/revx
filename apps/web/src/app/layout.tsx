import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/shared/providers";
import "./globals.css";
import { Preloader } from "@/components/shared/preloader";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "RevXAI — Revved by Intelligence.",
    template: "%s | RevXAI",
  },
  description:
    "AI-powered B2B lead discovery, qualification, enrichment, and outreach CRM.",
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${bricolage.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-navy-950 font-sans text-slate-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        <Providers>
          <Preloader />
          {children}
        </Providers>
      </body>
    </html>
  );
}
