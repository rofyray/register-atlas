import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from "next/font/google";
import "./globals.css";
import { NAV, SITE } from "@/lib/copy";

const condensed = IBM_Plex_Sans_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-condensed" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
const stamp = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-stamp" });

export const metadata: Metadata = {
  title: { default: `${SITE.name}: voter registration by state`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { title: SITE.name, description: SITE.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b111b", viewportFit: "cover" };

// Each country (and the landing page) brings its own header and footer.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${condensed.variable} ${body.variable} ${mono.variable} ${stamp.variable}`}>
      <body>
        <a className="skip" href="#content">{NAV.skip}</a>
        {children}
      </body>
    </html>
  );
}
