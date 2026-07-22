import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { EnquireModalProvider } from "@/components/enquire/EnquireModal";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Accredian Enterprise | Corporate Learning & Training Solutions",
  description:
    "Cultivate high-performance teams through expert-led corporate learning programs in Gen-AI, leadership, data, and operations.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <EnquireModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </EnquireModalProvider>
      </body>
    </html>
  );
}
