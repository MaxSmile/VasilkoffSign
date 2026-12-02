import type { Metadata } from "next";
import { Mulish } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const mulish = Mulish({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-ui",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vasilkoff Sign",
  description:
    "Electronic document signing by Vasilkoff. Review and sign agreements securely.",
  icons: {
    apple: "/apple-icon.png",
    icon: [
      { type: "image/svg+xml", url: "/icon.svg" },
      { url: "/favicon.ico" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${mulish.variable} antialiased`}>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
