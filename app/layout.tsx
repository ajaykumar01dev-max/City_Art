import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/header/Navigation";
import Footer from "./components/footer/Footer";
import SocialProfiles from "./components/socialMedia/SocialProfiles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "City Art | Creative Design & Digital Solutions",
    template: "%s | City Art",
  },
  description:
    "City Art is a creative studio delivering modern design, branding, web development, and digital solutions for businesses worldwide.",

  applicationName: "City Art",
  keywords: [
    "City Art",
    "creative agency",
    "web design",
    "web development",
    "UI UX design",
    "branding",
    "digital solutions",
    "portfolio website",
  ],
  authors: [{ name: "City Art Team" }],
  creator: "City Art",
  publisher: "City Art",

  twitter: {
    card: "summary_large_image",
    title: "City Art | Creative Design & Digital Solutions",
    description:
      "Modern design, branding & web solutions crafted by City Art.",
    images: ["/og-image.png"],
    creator: "@cityart", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <SocialProfiles />
        {children}
        <Footer />
      </body>
    </html>
  );
}
