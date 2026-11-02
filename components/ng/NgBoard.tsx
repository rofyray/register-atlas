"use client";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import NgMap from "./NgMap";
import { AnnouncedChip, TagBoxes } from "./Tags";
import DaysUntil from "../DaysUntil";
import styles from "../Board.module.css";
import { NG_AGG, NG_BOARD, NG_METRIC, NG_READOUT, NG_STATUS } from "@/lib/copy-ng";
import { compact, dateLong, dateShort, fmt } from "@/lib/format";
import { NG_METRICS, ngBand, ngDateType, ngLit, ngStatePath, pct } from "@/lib/ng-format";
import type { NgEdition, NgEntry, NgMetric } from "@/lib/ng-types";

const BAND_FILL = ["var(--band-0)", "var(--band-1)", "var(--band-2)", "var(--band-3)", "var(--band-4)"];
const NO_MEASURE = "#3a3222";

type Props = {
  edition: NgEdition;
  entries: NgEntry[];
  map: { viewBox: string; paths: Record<string, string>; labels: Record<string, [number, number]> };
  national: { registered: number; note?: string; source?: string; url?: string; asOf?: string };
  finalRegisterDate: string;
  source2023?: { label: string; url: string };
};

export default function NgBoard({ edition, entries, map, national, finalRegisterDate, source2023 }: Props) {
  const is27 = edition === "2027";
  const by = useMemo(() => Object.fromEntries(entries.map((e) => [e.code, e])), [entries]);
  const names = useMemo(() => Object.fromEntries(entries.map((e) => [e.code, e.name])), [entries]);
  const [metric, setMetric] = useState<NgMetric>("registered");
  const [sel, setSel] = useState(is27 ? "OS" : "KT");

  const counts = (e: NgEntry) => (is27 ? e.y27 : e.y23);
  const isLit = (e: NgEntry) => (is27 ? ngLit(e) : true);
  const litCount = entries.filter(isLit).length;

  const paint = (code: string) => {
    const e = by[code];
    if (!isLit(e)) return { fill: "var(--dark-state)" };
    const v = counts(e)[metric];
    if (v == null) return { fill: NO_MEASURE, dashed: true };
    const b = ngBand(metric, v);
    if (is27 && e.status === "announced") return { fill: BAND_FILL[b], opacity: 0.62, dashed: true, outline: "var(--warn)", light: b >= 2 };
    if (is27 && e.status === "early") return { fill: BAND_FILL[b], opacity: 0.55, light: b >= 2 };
    return { fill: BAND_FILL[b], light: b >= 2 };
  };
  const tip = (code: string) => {
    const e = by[code];
    if (!isLit(e)) return NG_STATUS.missing;
    const v = counts(e)[metric];
    return v == null ? NG_METRIC.none(NG_METRIC.long[metric]) : `${compact(v)}${is27 ? ` · ${NG_STATUS[e.status]}` : ""}`;
  };

  const ticker = entries.filter(isLit).sort((a, b) => (counts(b).registered ?? 0) - (counts(a).registered ?? 0));
  const bands = metric === "uncollected" ? NG_BOARD.bands.uncollected : NG_BOARD.bands.people;

  return (
    <div className={styles.board}>
      <div className="page-head">
        <div>
          <h1>{is27 ? NG_BOARD.title2027 : NG_BOARD.title2023}</h1>
          <p className="dek">{is27 ? NG_BOARD.dek2027 : NG_BOARD.dek2023}</p>
        </div>
        <div className="control">
          <span className="mono-label" id="metric-label">{NG_METRIC.label}</span>
          <div className="seg" role="group" aria-labelledby="metric-label">
            {NG_METRICS.map((m) => (
              <button key={m} type="button" aria-pressed={metric === m} onClick={() => setMetric(m)}>{NG_METRIC.short[m]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.tickerRow}>
        <span className="mono-label">{is27 ? NG_BOARD.ticker2027 : NG_BOARD.ticker2023}</span>
        <div className={styles.ticker}>
          {ticker.map((e) => (
            <button key={e.code} type="button" className={`${styles.chip} ${styles.chipCode}`} aria-pressed={sel === e.code} onClick={() => setSel(e.code)} aria-label={e.name}>
              {e.code}
              <em>{compact(counts(e).registered)}</em>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.mapCol}>
          <NgMap map={map} names={names} paint={paint} selected={sel} onPick={setSel} tip={tip} label={NG_BOARD.mapLabel} />
          <ul className={styles.legend} aria-label="Legend">
            {bands.map((l, i) => <li key={l}><i style={{ background: BAND_FILL[i] }} />{l}</li>)}
            {is27 && <li><i style={{ background: "var(--dark-state)", outline: "1px solid var(--dark-edge)" }} />{NG_BOARD.legendNone}</li>}
            {is27 && <li><i style={{ background: BAND_FILL[3], opacity: 0.62, outline: "1px dashed var(--warn)" }} />{NG_BOARD.legendAnnounced}</li>}
            {is27 && <li><i style={{ background: BAND_FILL[3], opacity: 0.55 }} />{NG_BOARD.legendEarly}</li>}
            {is27 && metric !== "registered" && <li><i style={{ background: NO_MEASURE, outline: "1px dashed var(--faint)" }} />{NG_BOARD.legendNoMeasure}</li>}
          </ul>
        </div>
        <Readout e={by[sel]} is27={is27} metric={metric} source2023={source2023} />
      </div>

      {is27 && (
        <div className={styles.timeline} style={{ gridTemplateColumns: "minmax(0, 1fr) auto" }}>
          <p className={styles.scrubStatic}>
            {NG_BOARD.finalRegister(0)} · <DaysUntil date={finalRegisterDate} />
          </p>
          <p className={styles.lit}><b className="num">{litCount}</b>{NG_BOARD.lit(litCount)}</p>
        </div>
      )}

      <div className={styles.national}>
        <p className="num">{fmt(national.registered)}</p>
        <div>
          <p>{is27 ? NG_BOARD.national2027(fmt(national.registered)) : NG_BOARD.national2023(fmt(national.registered))}</p>
          <p className={styles.footnoteInline}>
            {is27 ? NG_BOARD.national2027Note : NG_BOARD.national2023Note}
            {is27 && national.url && <> <a className="link ext" href={national.url} target="_blank" rel="noopener noreferrer">{dateLong(national.asOf)} briefing</a></>}
          </p>
        </div>
      </div>
    </div>
  );
}

function Readout({ e, is27, metric, source2023 }: { e: NgEntry; is27: boolean; metric: NgMetric; source2023?: { label: string; url: string } }) {
  const head = (
    <div className={styles.id}>
      <span className={styles.idCode} aria-hidden="true">{e.code}</span>
      <div>
        <h2>{e.name}</h2>
        <p className="mono-label">{e.zone}{is27 ? ` · ${NG_STATUS[e.status]}` : " · INEC · 2023"}</p>
      </div>
    </div>
  );
  const open = <Link className="link" href={ngStatePath(e.code)}>{NG_READOUT.open(e.name)}</Link>;

  if (is27 && e.status === "missing") {
    return (
      <aside className={styles.readout} aria-live="polite">
        {head}
        <p className={`${styles.big} ${styles.off}`}>{NG_READOUT.notIn}</p>
        <p className={styles.note}>{NG_READOUT.notInBody(e.name)}</p>
        {open}
      </aside>
    );
  }
  const c = is27 ? e.y27 : e.y23;
  const v = c[metric];
  const share = pct(c.collected, c.registered);
  const tags = is27 ? e.y27.tags : e.y23.tags;
  return (
    <aside className={styles.readout} aria-live="polite">
      {head}
      <div>
        <p className={`${styles.big} num ${v == null ? styles.off : ""}`}>{v == null ? NG_METRIC.none(NG_METRIC.long[metric]) : fmt(v)}</p>
        <p className="mono-label">
          {NG_METRIC[metric]}
          {is27 ? ` · ${ngDateType(e.y27.dateType)} ${dateShort(e.y27.asOf)}` : " · Jan 2023"}
        </p>
      </div>
      {share != null && (
        <div className={styles.bar} aria-hidden="true"><span style={{ width: `${share}%` }} /><span /></div>
      )}
      <dl className={styles.kv}>
        {NG_METRICS.filter((m) => m !== metric && c[m] != null).map((m) => <Fragment key={m}><dt>{NG_METRIC.short[m]}</dt><dd className="num">{fmt(c[m])}</dd></Fragment>)}
        {share != null && <><dt>{NG_METRIC.short.collected} %</dt><dd className="num">{(is27 ? share : e.y23.collectedPct).toFixed(1)}%</dd></>}
        <dt>{NG_READOUT.added}</dt>
        <dd>
          {is27
            ? e.y27.agg
              ? <>{NG_AGG.sumOf(e.y27.agg.count)}. <span className={e.y27.agg.matches ? styles.match : styles.warn}>{NG_AGG.match}</span></>
              : NG_AGG.statewide
            : NG_AGG.table2023}
        </dd>
        <dt>{NG_READOUT.source}</dt>
        <dd>{is27 ? e.y27.label : source2023?.label}</dd>
      </dl>
      {is27 && e.status === "announced" && (
        <div className="tagbox announced"><AnnouncedChip /><p>{NG_READOUT.announcedNote}</p></div>
      )}
      {is27 && e.status === "early" && <p className={styles.note}>{NG_READOUT.earlyNote}</p>}
      <TagBoxes tags={tags} />
      {is27 && e.y27.note && e.status !== "announced" && <p className={styles.note}>{e.y27.note}</p>}
      <div className={styles.links}>
        {open}
        {is27 && e.y27.url && <a className="link ext" href={e.y27.url} target="_blank" rel="noopener noreferrer">{NG_READOUT.official}</a>}
        {!is27 && source2023 && <a className="link ext" href={source2023.url} target="_blank" rel="noopener noreferrer">{NG_READOUT.official}</a>}
      </div>
    </aside>
  );
}
