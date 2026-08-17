import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Navgal Aerospace — Pioneering Advanced Propulsion",
    template: "%s | Navgal Aerospace",
  },
  description:
    "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
  keywords: [
    "Navgal",
    "Navgal Aerospace",
    "aerospace",
    "propulsion",
    "rocket",
    "NAV program",
    "dual-fuel",
    "orbital sustainability",
    "space technology",
    "Indian aerospace",
  ],
  authors: [{ name: "Navgal Aerospace" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Navgal Aerospace",
    title: "Navgal Aerospace — Pioneering Advanced Propulsion",
    description:
      "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Navgal Aerospace — Pioneering Advanced Propulsion",
    description:
      "Pioneering advanced dual-fuel systems and onboard resource generation to drive cost-effective access to space and ensure orbital sustainability.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-deep-space text-lunar-white">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
