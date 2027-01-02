import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Jost } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { DemoChat } from "@/components/DemoChat";
import { BASE_PATH } from "@/lib/basePath";
import DemoNotice from "./DemoNotice";
import "./globals.css";
import "./reveal.css";
import "./lines.css";
import "./scroll.css";
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';
import ThankYou from '@/components/ThankYou';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  ...pageMetadata({
    title: "Clear Vision Optometry | Harlan Bay Eye Care",
    description:
      "Comprehensive eye exams, designer frames, and contact lens fittings in Harlan Bay. Book your exam online.",
    path: "",
  }),
  title: {
    default: "Clear Vision Optometry | Harlan Bay Eye Care",
    template: "%s | Clear Vision Optometry",
  },
  // Fictional business: keep it out of search (see DemoNotice).
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${jost.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-cv-bg text-cv-ink pb-14 sm:pb-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-cv-teal focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <SampleBar />
        <Nav />
        <div className="flex-1">{children}</div>
        <Footer />
        <DemoNotice />
        <ThankYou />
        <DemoChat
          site="clear-vision"
          name="Clear Vision"
          note="AI assistant for a fictional eye clinic. It can make mistakes, it can't give medical advice, and it can't book a visit."
          greeting="Hi! I can help with exams, insurance, frames and hours. What do you need?"
          starters={["What does my first exam include?", "When should my child's eyes be checked?", "I see new floaters. What now?"]}
          base={BASE_PATH}
          pages={{ "/#book": "the booking form", "/#insurance": "the insurance section", "/#frames": "the frames", "/#contact": "the address and hours", "/services/comprehensive-eye-exams": "the Eye exams page", "/services/urgent-eye-care": "the Urgent eye care page" }}
          theme={{
            "--chat-main": "#0C6B8A",
            "--chat-on-main": "#FFFFFF",
            "--chat-paper": "#FFFFFF",
            "--chat-card": "#E8F1F5",
            "--chat-ink": "#0E1117",
            "--chat-line": "rgb(14 17 23 / 0.22)",
            "--chat-radius": "0px",
            "--chat-font": "var(--font-geist-sans), system-ui, sans-serif",
            "--chat-head-font": "var(--font-jost), system-ui, sans-serif",
          }}
        />
        <MobileActionBar />
      </body>
    </html>
  );
}
