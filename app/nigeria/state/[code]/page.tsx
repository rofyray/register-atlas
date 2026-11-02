import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LgaList from "@/components/ng/LgaList";
import { Plate } from "@/components/ng/Plates";
import { AnnouncedChip, TagBoxes } from "@/components/ng/Tags";
import styles from "../../../usa/state/[code]/state.module.css";
import { NG_AGG, NG_METRIC, NG_READOUT, NG_STATE, NG_STATUS } from "@/lib/copy-ng";
import { dateLong, fmt } from "@/lib/format";
import { getNg2023, getNg2027, lgas, metaNg2023, metaNg2027, ngEntries } from "@/lib/ng";
import { ngDateType, pct } from "@/lib/ng-format";

export const dynamicParams = false;
export function generateStaticParams() {
  return ngEntries.map((e) => ({ code: e.code.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps<"/nigeria/state/[code]">): Promise<Metadata> {
  const { code } = await params;
  const s = getNg2027(code);
  if (!s) return {};
  return {
    title: s.name,
    description: s.registered != null
      ? `${s.name}: ${fmt(s.registered)} registered voters, ${NG_STATUS[s.status].toLowerCase()} ${dateLong(s.asOf)}.`
      : `${s.name}: ${NG_STATUS.missing}. 2023 register: ${fmt(getNg2023(code)?.registered)}.`,
  };
}

export default async function NgStatePage({ params }: PageProps<"/nigeria/state/[code]">) {
  const { code } = await params;
  const s = getNg2027(code);
  const o = getNg2023(code);
  const e = ngEntries.find((x) => x.code === code.toUpperCase());
  if (!s || !o || !e) notFound();
  const rows = s.aggregation ? await lgas(s.code) : null;
  const lit = s.status !== "missing";
  const share27 = pct(s.collected, s.registered);

  return (
    <div className="wrap">
      <p className={styles.back}><Link href="/nigeria/table">← {NG_STATE.back}</Link></p>
      <header className={styles.head}>
        <div className={styles.flagBox} style={{ width: 260, aspectRatio: "auto", background: "var(--album)" }}>
          <Plate e={e} is27 size="lg" />
        </div>
        <div className={styles.title}>
          <p className="mono-label">{s.zone} · {s.code}</p>
          <h1>{s.name}</h1>
          {s.status === "announced" ? <AnnouncedChip /> : <span className={`chip ${s.status}`}>{NG_STATUS[s.status]}{lit && s.asOf ? ` · ${ngDateType(s.dateType)} ${dateLong(s.asOf)}` : ""}</span>}
        </div>
      </header>

      <section className={styles.section} aria-labelledby="h-2027">
        <h2 id="h-2027">{NG_STATE.heading2027}</h2>
        {!lit ? (
          <>
            <p className={styles.missing}>{NG_STATE.missingTitle}</p>
            <p className={styles.lede}>{NG_READOUT.notInBody(s.name)} INEC certifies the final register on {dateLong(metaNg2027.finalRegisterDate)}.</p>
          </>
        ) : (
          <>
            <div className={styles.figures}>
              <div>
                <p className={`${styles.big} num`}>{fmt(s.registered)}</p>
                <p className="mono-label">{NG_METRIC.long.registered}</p>
              </div>
              <dl className={styles.split}>
                {(["collected", "uncollected"] as const).map((k) => (
                  <div key={k}><dt className="mono-label">{NG_METRIC[k]}</dt><dd className="num">{s[k] == null ? <span className="blank">Not given</span> : fmt(s[k])}</dd></div>
                ))}
                {share27 != null && <div><dt className="mono-label">Collected %</dt><dd className="num">{share27.toFixed(1)}%</dd></div>}
              </dl>
            </div>
            {share27 != null && <div className={styles.bar} aria-hidden="true"><span style={{ width: `${share27}%` }} /><span /></div>}

            {(s.status === "announced" || s.tags.length > 0) && (
              <>
                <h3 className={styles.h3}>{NG_STATE.tags}</h3>
                <div style={{ maxWidth: 760, display: "grid", gap: 10 }}>
                  {s.status === "announced" && <div className="tagbox announced"><AnnouncedChip /><p>{NG_READOUT.announcedNote}</p></div>}
                  <TagBoxes tags={s.tags} />
                </div>
              </>
            )}

            <h3 className={styles.h3}>{NG_AGG.heading}</h3>
            {s.aggregation && rows ? (
              <>
                <p className={styles.lede}>{NG_AGG.intro(s.aggregation.count, s.aggregation.wards, s.aggregation.lgas)}</p>
                <LgaList rows={rows} check={s.aggregation.check} units={s.aggregation.count} caption={`${s.name} 2027 edition counts by local government area`} />
              </>
            ) : (
              <p className={styles.lede}>{NG_AGG.statewide}</p>
            )}

            <div className={styles.grid}>
              <section aria-labelledby="h-src">
                <h3 id="h-src" className={styles.h3}>{NG_STATE.where}</h3>
                <dl className={styles.kv}>
                  <dt>{NG_STATE.agency}</dt><dd>{s.sourceName}</dd>
                  <dt>{NG_STATE.report}</dt><dd>{s.sourceLabel}</dd>
                  <dt>{NG_STATE.dated}</dt><dd>{dateLong(s.asOf)} ({ngDateType(s.dateType)})</dd>
                  <dt>{NG_STATE.checkedLabel}</dt><dd>{dateLong(metaNg2027.checkedAt)}</dd>
                </dl>
                <p className={styles.links}>
                  {s.sourceUrl && <a className="link ext" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">{NG_STATE.link}</a>}
                  {s.additionalSourceUrl && <a className="link ext" href={s.additionalSourceUrl} target="_blank" rel="noopener noreferrer">{NG_STATE.extraLink}</a>}
                </p>
              </section>
              <section aria-labelledby="h-notes">
                <h3 id="h-notes" className={styles.h3}>{NG_STATE.notes}</h3>
                <p className={styles.lede}>{s.note}</p>
                {s.evidence && <><p className="mono-label">{NG_STATE.evidence}</p><blockquote className={styles.quote}>{s.evidence}</blockquote></>}
              </section>
            </div>
          </>
        )}
      </section>

      <section className={styles.section} aria-labelledby="h-2023">
        <h2 id="h-2023">{NG_STATE.heading2023}</h2>
        <div className={styles.figures}>
          <div>
            <p className={`${styles.big} ${styles.big24} num`}>{fmt(o.registered)}</p>
            <p className="mono-label">{NG_METRIC.long.registered} · January 2023</p>
          </div>
          <dl className={styles.split}>
            <div><dt className="mono-label">{NG_METRIC.collected}</dt><dd className="num">{fmt(o.collected)}</dd></div>
            <div><dt className="mono-label">{NG_METRIC.uncollected}</dt><dd className="num">{fmt(o.uncollected)}</dd></div>
            <div><dt className="mono-label">Collected %</dt><dd className="num">{o.collectedPct.toFixed(1)}%</dd></div>
          </dl>
        </div>
        <div className={styles.bar} aria-hidden="true"><span style={{ width: `${o.collectedPct}%` }} /><span /></div>
        <p className={styles.small}>{NG_STATE.note2023} {NG_AGG.table2023}</p>
        {o.tags.length > 0 && <div style={{ maxWidth: 760, margin: "12px 0" }}><TagBoxes tags={o.tags} /></div>}
        <p className={styles.links}>
          <a className="link ext" href={metaNg2023.sourceUrl} target="_blank" rel="noopener noreferrer">{metaNg2023.sourceLabel}</a>
          <span className="blank">Archived copy; <a className="link ext" href={metaNg2023.originalUrl} target="_blank" rel="noopener noreferrer">original address</a> no longer works.</span>
        </p>
      </section>

      <p className={styles.links}>
        <Link className="link" href={`/nigeria/compare?s=${s.code.toLowerCase()}`}>{NG_STATE.compareWith(s.name)}</Link>
        <span className="blank">{NG_STATE.slogan}: {e.slogan}</span>
      </p>
    </div>
  );
}
