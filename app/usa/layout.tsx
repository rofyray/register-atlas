import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { SITE } from "@/lib/copy";
import { lastChecked, meta2026 } from "@/lib/data";

export const metadata: Metadata = {
  title: { default: `${SITE.name}: 2026 voter registration by state`, template: `%s · ${SITE.name}` },
};

export default function UsaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader country="usa" electionDate={meta2026.electionDate} checkedAt={lastChecked()} />
      <main id="content">{children}</main>
      <footer className="site-foot">
        <div className="wrap">
          <p className="name">{SITE.name.toUpperCase()} · UNITED STATES</p>
          {SITE.footer.map((p) => <p key={p}>{p}</p>)}
        </div>
      </footer>
    </>
  );
}
