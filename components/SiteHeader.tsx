"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLOCK, NAV } from "@/lib/copy";
import { dateLong, dayOf } from "@/lib/format";

function clockText(electionDate: string, now: Date) {
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const days = Math.round((dayOf(electionDate).getTime() - dayOf(today).getTime()) / 864e5);
  return days > 0 ? CLOCK.before(days) : days === 0 ? CLOCK.today : CLOCK.after;
}

export default function SiteHeader({ electionDate, checkedAt }: { electionDate: string; checkedAt: string }) {
  const path = usePathname() || "/";
  const is2024 = path === "/2024" || path.startsWith("/2024/");
  const base = is2024 ? "/2024" : "";
  const view = path.replace(/^\/2024/, "") || "/";
  // Rendered first with the build date; the visitor's own date replaces it after load.
  const [clock, setClock] = useState<string | null>(null);
  useEffect(() => setClock(clockText(electionDate, new Date())), [electionDate]);

  const editionHref = (e: "2026" | "2024") => {
    const v = ["/", "/album", "/table"].includes(view) ? view : "/";
    return e === "2024" ? `/2024${v === "/" ? "" : v}` : v;
  };
  const tab = (href: string, label: string, match: (p: string) => boolean) => (
    <Link href={href} aria-current={match(path) ? "page" : undefined}>{label}</Link>
  );

  return (
    <header className="site-head">
      <div className="wrap">
        <div className="head-row">
          <Link href={base || "/"} className="brand"><span className="brand-lamp" aria-hidden="true" />REGISTER ATLAS</Link>
          <nav className="edition" aria-label={NAV.editionLabel}>
            <Link href={editionHref("2026")} aria-current={!is2024}>{NAV.editions["2026"]}</Link>
            <Link href={editionHref("2024")} aria-current={is2024}>{NAV.editions["2024"]}</Link>
          </nav>
          <p className="clock">
            {is2024 ? <span>{CLOCK.archive}</span> : <><span>{clock ?? "\u00a0"}</span><b>{CLOCK.checked(dateLong(checkedAt))}</b></>}
          </p>
        </div>
        <nav className="nav" aria-label="Views">
          {tab(base || "/", NAV.board, (p) => p === "/" || p === "/2024")}
          {tab(`${base}/album`, NAV.album, (p) => p.endsWith("/album"))}
          {tab(`${base}/table`, NAV.table, (p) => p.endsWith("/table"))}
          {tab("/compare", NAV.compare, (p) => p.startsWith("/compare"))}
          <span className="spacer" />
          {tab("/sources", NAV.sources, (p) => p.startsWith("/sources"))}
          {tab("/method", NAV.method, (p) => p.startsWith("/method"))}
          {tab("/updates", NAV.updates, (p) => p.startsWith("/updates"))}
        </nav>
      </div>
    </header>
  );
}
