import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Mujhtaba — Software engineer",
  description:
    "Computer science student in Jaipur working in C++, Python and JavaScript, from fraud-detection models to responsive web apps.",
};

export const viewport: Viewport = {
  themeColor: "#0a0b0a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} is-loading antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!location.hash){history.scrollRestoration="manual";}`,
          }}
        />
      </head>
      <body className="grain">
        <noscript>
          <style>{`.preloader{display:none!important}html.is-loading .rise,html.is-loading .fade-in{animation-play-state:running!important}`}</style>
        </noscript>
        <Preloader />
        <Cursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
