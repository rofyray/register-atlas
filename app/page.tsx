import type { Metadata } from "next";
import Link from "next/link";
import DaysUntil from "@/components/DaysUntil";
import styles from "./landing.module.css";
import { SITE } from "@/lib/copy";
import { LANDING } from "@/lib/copy-ng";
import { COUNTRIES } from "@/lib/countries";
import { entries, lastChecked, meta2026 } from "@/lib/data";
import { dateLong, dateShort } from "@/lib/format";
import { metaNg2027, ngEntries, ngLastChecked } from "@/lib/ng";

export const metadata: Metadata = { title: { absolute: `${SITE.name}: voter registration by state, USA and Nigeria` } };

type Lamp = { code: string; name: string; kind: "ok" | "announced" | "missing" | "na" };

type Card = {
  key: "usa" | "nigeria";
  units: string;
  elections: { kind: string; date: string }[];
  lampTitle: string;
  lamps: Lamp[];
  confirmed: number;
  note: string;
  cta: string;
};

const WEEKDAY = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });

export default function Landing() {
  const usLamps: Lamp[] = [...entries]
    .sort((a, b) => a.code.localeCompare(b.code))
    .map((e) => ({ code: e.code, name: e.name, kind: e.status === "na" ? "na" : e.status === "ok" || e.status === "early" ? "ok" : "missing" }));
  const newest = [...entries].filter((e) => e.status === "ok" || e.status === "early").sort((a, b) => (b.y26.asOf ?? "").localeCompare(a.y26.asOf ?? ""))[0];
  const ngLamps: Lamp[] = [...ngEntries]
    .sort((a, b) => a.code.localeCompare(b.code))
    .map((e) => ({ code: e.code, name: e.name, kind: e.status === "ok" || e.status === "early" ? "ok" : e.status === "missing" ? "missing" : "announced" }));
  const ngConfirmed = ngEntries.filter((e) => e.status === "ok" || e.status === "early").length;
  const ngAnnounced = ngEntries.filter((e) => e.status === "announced").length;
  const ngEarly = ngEntries.filter((e) => e.status === "early");

  const cards: Card[] = [
    {
      key: "usa",
      units: "50 states + DC",
      elections: [{ kind: "Midterms", date: meta2026.electionDate }],
      lampTitle: "2026 midterms · state reports",
      lamps: usLamps,
      confirmed: usLamps.filter((l) => l.kind === "ok").length,
      note: `Newest report: ${newest.name}, ${dateShort(newest.y26.asOf)}. North Dakota has no voter registration.`,
      cta: "Open the US board",
    },
    {
      key: "nigeria",
      units: "36 states + FCT",
      elections: [
        { kind: "Presidential + National Assembly", date: metaNg2027.electionDate },
        { kind: "Governorship + State Assembly", date: metaNg2027.governorshipDate },
      ],
      lampTitle: "2027 general · state reports",
      lamps: ngLamps,
      confirmed: ngConfirmed,
      note: ngEntries.every((e) => e.status === "ok")
        ? "Every state confirmed from INEC's final register."
        : `INEC certifies the final register on ${dateLong(metaNg2027.finalRegisterDate)}. Until then, ${ngAnnounced} states have figures announced by INEC's chairman${ngEarly.length ? `, and ${ngEarly.map((e) => e.name).join(", ")} ${ngEarly.length === 1 ? "has" : "have"} INEC's register from a 2026 governorship election` : ""}.`,
      cta: "Open the Nigeria board",
    },
  ];
  const checked = [lastChecked(), ngLastChecked()].sort().at(-1)!;

  return (
    <>
      <header className="site-head">
        <div className={`wrap ${styles.head}`}>
          <Link href="/" className="brand"><span className="brand-lamp" aria-hidden="true" />REGISTER ATLAS</Link>
          <p className={styles.checked}>Last checked <b>{dateLong(checked)}</b></p>
        </div>
      </header>
      <main id="content" className="wrap">
        <section className={styles.hero}>
          <p className="mono-label">{LANDING.eyebrow}</p>
          <h1>{LANDING.h1}</h1>
          <p className="dek">{LANDING.dek}</p>
        </section>

        <div className={styles.cards}>
          {cards.map((c) => {
            const k = COUNTRIES[c.key];
            return (
              <Link key={c.key} href={k.base} className={styles.card} aria-label={`${c.cta}: ${k.name}`}>
                <div className={styles.top}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={k.flag} alt="" className={styles.flag} width={108} height={60} />
                  <div className={styles.name}>
                    <h2>{k.name}</h2>
                    <p>{c.units}</p>
                  </div>
                  <span className={styles.path}>{k.base}</span>
                </div>

                <div className={styles.elections}>
                  {c.elections.map((e) => (
                    <div key={e.kind}>
                      <p className="mono-label">{e.kind}</p>
                      <p className={styles.date}>{WEEKDAY(e.date)}, {dateLong(e.date)}</p>
                      <DaysUntil date={e.date} className={styles.days} />
                    </div>
                  ))}
                </div>

                <div>
                  <div className={styles.lampHead}>
                    <p className="mono-label">{c.lampTitle}</p>
                    <p>{LANDING.confirmed(c.confirmed, c.lamps.length)}</p>
                  </div>
                  <ul className={styles.lamps} aria-label={`${c.lampTitle}: ${LANDING.confirmed(c.confirmed, c.lamps.length)}`}>
                    {c.lamps.map((l) => (
                      <li key={l.code} data-kind={l.kind} title={`${l.name}: ${LANDING.legend[l.kind]}`}>
                        <span aria-hidden="true">{l.code}</span>
                        <span className="sr-only">{l.name}: {LANDING.legend[l.kind]}</span>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.note}>{c.note}</p>
                </div>

                <div className={styles.editions}>
                  <span className="mono-label">{LANDING.editions}</span>
                  <span className={styles.current}>{k.editions[k.current]}</span>
                  <span className={styles.archive}>{k.editions[k.archive]}</span>
                </div>

                <span className={styles.go}>
                  {c.cta}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </Link>
            );
          })}
        </div>

        <ul className={styles.legend} aria-label="Legend">
          {(["ok", "announced", "missing", "na"] as const).map((k) => <li key={k} data-kind={k}><i aria-hidden="true" />{LANDING.legend[k]}</li>)}
        </ul>

        <section className={styles.how} aria-label="How the atlas works">
          {LANDING.how.map(([h, p], i) => (
            <div key={h}>
              <p className={styles.step}>{String(i + 1).padStart(2, "0")}</p>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </section>
      </main>
      <footer className="site-foot">
        <div className="wrap">
          <p className="name">{SITE.name.toUpperCase()}</p>
          <p>{LANDING.footer}</p>
        </div>
      </footer>
    </>
  );
}
