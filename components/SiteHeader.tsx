"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CLOCK, NAV } from "@/lib/copy";
import { COUNTRIES, type CountryKey } from "@/lib/countries";
import { dateLong, dayOf } from "@/lib/format";

function clockText(c: (typeof COUNTRIES)[CountryKey]["clock"], electionDate: string, now: Date) {
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const days = Math.round((dayOf(electionDate).getTime() - dayOf(today).getTime()) / 864e5);
  return days > 0 ? c.before(days) : days === 0 ? c.today : c.after;
}

export default function SiteHeader({ country, electionDate, checkedAt }: { country: CountryKey; electionDate: string; checkedAt: string }) {
  const c = COUNTRIES[country];
  const path = usePathname() || c.base;
  const archiveBase = `${c.base}/${c.archive}`;
  const isArchive = path === archiveBase || path.startsWith(`${archiveBase}/`);
  const base = isArchive ? archiveBase : c.base;
  const view = path.slice(base.length) || "";
  // Rendered first with the build date; the visitor's own date replaces it after load.
  const [clock, setClock] = useState<string | null>(null);
  useEffect(() => setClock(clockText(c.clock, electionDate, new Date())), [c, electionDate]);

  const editionView = c.views.some((v) => v.perEdition && v.href === view) ? view : "";
  const tab = (href: string, label: string, current: boolean) => (
    <Link key={href} href={href} aria-current={current ? "page" : undefined}>{label}</Link>
  );

  return (
    <header className="site-head">
      <div className="wrap">
        <div className="head-row">
          <Link href="/" className="brand"><span className="brand-lamp" aria-hidden="true" />REGISTER ATLAS</Link>
          <nav className="country" aria-label={NAV.countryLabel}>
            {Object.values(COUNTRIES).map((o) => (
              <Link key={o.key} href={o.base} aria-current={o.key === country}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.flag} alt="" width={21} height={12} />{o.short}
              </Link>
            ))}
          </nav>
          <nav className="edition" aria-label={NAV.editionLabel}>
            <Link href={`${c.base}${editionView}`} aria-current={!isArchive}>{c.editions[c.current]}</Link>
            <Link href={`${archiveBase}${editionView}`} aria-current={isArchive}>{c.editions[c.archive]}</Link>
          </nav>
          <p className="clock">
            {isArchive ? <span>{c.clock.archive}</span> : <><span>{clock ?? " "}</span><b>{CLOCK.checked(dateLong(checkedAt))}</b></>}
          </p>
        </div>
        <nav className="nav" aria-label="Views">
          {c.views.map((v) => {
            const href = v.perEdition ? `${base}${v.href}` : `${c.base}${v.href}`;
            const current = v.href === "" ? path === base : path.startsWith(`${c.base}${v.href}`) || path.startsWith(`${archiveBase}${v.href}`);
            return tab(href || "/", v.label, current);
          })}
          <span className="spacer" />
          {c.pages.map((v) => tab(`${c.base}${v.href}`, v.label, path.startsWith(`${c.base}${v.href}`)))}
        </nav>
      </div>
    </header>
  );
}
