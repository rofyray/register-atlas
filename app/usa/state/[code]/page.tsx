import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Flag from "@/components/Flag";
import JurisdictionList from "@/components/JurisdictionList";
import { Postmark, Stamp } from "@/components/Stamp";
import styles from "./state.module.css";
import { AGG, METRIC, READOUT, STATE, STATUS } from "@/lib/copy";
import { entries, get2024, get2026, jurisdictions } from "@/lib/data";
import { METRICS, dateLong, dateTypeLabel, fmt, headline } from "@/lib/format";
import type { Metric } from "@/lib/types";

export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map((e) => ({ code: e.code.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps<"/usa/state/[code]">): Promise<Metadata> {
  const { code } = await params;
  const s = get2026(code);
  if (!s) return {};
  const [m, v] = headline(s);
  return {
    title: s.name,
    description: v != null ? `${s.name}: ${fmt(v)} ${METRIC.long[m]} as of ${dateLong(s.asOf)}, from the ${s.sourceName}.` : `${s.name}: ${STATUS.missing}.`,
  };
}

export default async function StatePage({ params }: PageProps<"/usa/state/[code]">) {
  const { code } = await params;
  const s = get2026(code);
  const o = get2024(code);
  const e = entries.find((x) => x.code === code.toUpperCase());
  if (!s || !o || !e) notFound();
  const [j26, j24] = await Promise.all([jurisdictions("2026", s.code), jurisdictions("2024", s.code)]);
  const [m, v] = headline(s);
  const confirmed = e.status === "ok" || e.status === "early";
  const agg = s.aggregation;
  const published = agg ? (Object.fromEntries(Object.entries(agg.check).map(([k, c]) => [k, c!.published])) as Partial<Record<Metric, number>>) : undefined;

  return (
    <div className="wrap">
      <p className={styles.back}><Link href="/usa/table">← {STATE.back}</Link></p>
      <header className={styles.head}>
        <div className={styles.flagBox}>
          <Flag code={s.code} large className={styles.flag} label={`Flag of ${s.name}`} />
        </div>
        <div className={styles.title}>
          <p className="mono-label">{s.region} · {s.code}</p>
          <h1>{s.name}</h1>
          <span className={`chip ${e.status}`}>{STATUS[e.status]}{confirmed && s.asOf ? ` · ${dateTypeLabel(s.dateType)} ${dateLong(s.asOf)}` : ""}</span>
        </div>
        {confirmed && (
          <div className={styles.stampBox} aria-hidden="true">
            <Stamp e={e} edition="2026" size="lg" />
            <div className={styles.pm}><Postmark e={e} edition="2026" /></div>
          </div>
        )}
      </header>

      <section className={styles.section} aria-labelledby="h-2026">
        <h2 id="h-2026">{STATE.heading2026}</h2>
        {e.status === "na" ? (
          <p className={styles.lede}>{STATE.noRegistration}</p>
        ) : !confirmed ? (
          <>
            <p className={styles.missing}>{STATE.missingTitle}</p>
            <p className={styles.lede}>{READOUT.notInBody(s.name)}</p>
            <p className={styles.lede}>{s.note}</p>
          </>
        ) : (
          <>
            <div className={styles.figures}>
              <div>
                <p className={`${styles.big} num`}>{fmt(v)}</p>
                <p className="mono-label">{METRIC.long[m]}{m === "total" && s.totalDerived ? " · active + inactive" : ""}</p>
              </div>
              <dl className={styles.split}>
                {METRICS.filter((k) => k !== m).map((k) => (
                  <div key={k}><dt className="mono-label">{METRIC[k]}</dt><dd className="num">{s[k] == null ? <span className="blank">{METRIC.none(k)}</span> : fmt(s[k])}</dd></div>
                ))}
              </dl>
            </div>
            {s.active != null && s.inactive != null && (
              <div className={styles.bar} aria-hidden="true"><span style={{ width: `${(s.active / (s.active + s.inactive)) * 100}%` }} /><span /></div>
            )}
            {s.totalDerived && <p className={styles.small}>{AGG.derived}{s.code === "CO" ? ` ${AGG.coloradoPrereg}` : ""}</p>}

            <h3 className={styles.h3}>{AGG.heading}</h3>
            {agg && j26 ? (
              <>
                <p className={styles.lede}>{AGG.intro2026(agg.count, AGG.units[agg.unit], agg.file)} <span className={Object.values(agg.check).every((c) => !c!.difference) ? styles.ok : styles.warn}>{Object.values(agg.check).every((c) => !c!.difference) ? AGG.match + "." : AGG.differs(Object.values(agg.check).find((c) => c!.difference)!.difference) + "."}</span></p>
                <JurisdictionList rows={j26} sum={agg.sum} published={published} unit={AGG.units[agg.unit]} caption={`${s.name} 2026 counts by county`} />
              </>
            ) : (
              <p className={styles.lede}>{AGG.statewideOnly}</p>
            )}

            <div className={styles.grid}>
              <section aria-labelledby="h-src">
                <h3 id="h-src" className={styles.h3}>{STATE.where}</h3>
                <dl className={styles.kv}>
                  <dt>{STATE.agency}</dt><dd>{s.sourceName}</dd>
                  <dt>{STATE.report}</dt><dd>{s.sourceLabel}</dd>
                  <dt>{STATE.dated}</dt><dd>{dateLong(s.asOf)} ({dateTypeLabel(s.dateType)})</dd>
                  <dt>{STATE.checkedLabel}</dt><dd>{dateLong(s.checkedAt)}</dd>
                </dl>
                <p className={styles.links}>
                  {s.sourceUrl && <a className="link ext" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">{STATE.link}</a>}
                  {s.additionalSourceUrl && <a className="link ext" href={s.additionalSourceUrl} target="_blank" rel="noopener noreferrer">{STATE.extraLink}</a>}
                </p>
              </section>
              <section aria-labelledby="h-notes">
                <h3 id="h-notes" className={styles.h3}>{STATE.notes}</h3>
                <p className={styles.lede}>{s.note}</p>
                {s.evidence && <><p className="mono-label">{STATE.evidence}</p><blockquote className={styles.quote}>{s.evidence.replace(/Downloaded original retained as research\/[\w.-]+\.?/g, "").replace(/Downloaded original workbook research\/[\w.-]+\.?/g, "").trim()}</blockquote></>}
                {s.followUp && <><p className="mono-label">{STATE.followUp}</p><p className={styles.lede}>{s.followUp}</p></>}
              </section>
            </div>
          </>
        )}
      </section>

      <section className={styles.section} aria-labelledby="h-2024">
        <h2 id="h-2024">{STATE.heading2024}</h2>
        {o.total == null ? (
          <p className={styles.lede}>{o.note}</p>
        ) : (
          <>
            <div className={styles.figures}>
              <div>
                <p className={`${styles.big} ${styles.big24} num`}>{fmt(o.total)}</p>
                <p className="mono-label">{METRIC.long.total} · November 5, 2024</p>
              </div>
              <dl className={styles.split}>
                {(["active", "inactive"] as Metric[]).map((k) => (
                  <div key={k}><dt className="mono-label">{METRIC[k]}</dt><dd className="num">{o[k] == null ? <span className="blank">{METRIC.none(k)}</span> : fmt(o[k])}</dd></div>
                ))}
              </dl>
            </div>
            <p className={styles.small}>{STATE.note2024}{o.note ? ` ${o.note}` : ""}</p>
            <h3 className={styles.h3}>{AGG.heading}</h3>
            <p className={styles.lede}>{AGG.intro2024(o.jurisdictions)} {METRICS.filter((k) => o.coverage[k].reported < o.jurisdictions).map((k) => STATE.coverage(o.coverage[k].reported, o.jurisdictions, k)).join(" ")}</p>
            {j24 && <JurisdictionList rows={j24} sum={{ total: o.total, active: o.active, inactive: o.inactive }} unit="jurisdictions" caption={`${s.name} 2024 counts by jurisdiction`} />}
          </>
        )}
      </section>

      <p className={styles.links}>
        <Link className="link" href={`/usa/compare?s=${s.code.toLowerCase()}`}>{STATE.compareWith(s.name)}</Link>
        <span className="blank">{STATE.flagCredit}</span>
      </p>
    </div>
  );
}
