import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import { NAV, SITE } from "@/lib/copy";
import { lastChecked, meta2026 } from "@/lib/data";

const condensed = IBM_Plex_Sans_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-condensed" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono" });
const stamp = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-stamp" });

export const metadata: Metadata = {
  title: { default: `${SITE.name}: 2026 voter registration by state`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { title: SITE.name, description: SITE.description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b111b", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${condensed.variable} ${body.variable} ${mono.variable} ${stamp.variable}`}>
      <body>
        <a className="skip" href="#content">{NAV.skip}</a>
        <SiteHeader electionDate={meta2026.electionDate} checkedAt={lastChecked()} />
        <main id="content">{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <p className="name">{SITE.name.toUpperCase()}</p>
            {SITE.footer.map((p) => <p key={p}>{p}</p>)}
          </div>
        </footer>
      </body>
    </html>
  );
}
