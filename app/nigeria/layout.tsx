import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { SITE } from "@/lib/copy";
import { NG_SITE } from "@/lib/copy-ng";
import { metaNg2027, ngLastChecked } from "@/lib/ng";

export const metadata: Metadata = {
  title: { default: `${SITE.name}: Nigeria's register of voters by state`, template: `%s · Nigeria · ${SITE.name}` },
  description: NG_SITE.description,
};

export default function NigeriaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader country="nigeria" electionDate={metaNg2027.electionDate} checkedAt={ngLastChecked()} />
      <main id="content">{children}</main>
      <footer className="site-foot">
        <div className="wrap">
          <p className="name">{SITE.name.toUpperCase()} · NIGERIA</p>
          {NG_SITE.footer.map((p) => <p key={p}>{p}</p>)}
        </div>
      </footer>
    </>
  );
}
