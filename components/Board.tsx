"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import USMap, { type Paint } from "./USMap";
import Flag from "./Flag";
import styles from "./Board.module.css";
import { AGG, BOARD, METRIC, READOUT, STATUS } from "@/lib/copy";
import { band, compact, dateLong, dateShort, dateTypeLabel, dayOf, daysBetween, fmt, lit, statePath } from "@/lib/format";
import type { Edition, Entry, Metric } from "@/lib/types";

const BAND_FILL = ["var(--band-0)", "var(--band-1)", "var(--band-2)", "var(--band-3)", "var(--band-4)"];
const NO_MEASURE = "#3a3222";
const START = "2026-02-01";

type Props = {
  edition: Edition;
  entries: Entry[];
  paths: Record<string, string>;
  checkedAt: string;
  national?: { total: number; jurisdictions: number };
};

export default function Board({ edition, entries, paths, checkedAt, national }: Props) {
  const is26 = edition === "2026";
  const by = useMemo(() => Object.fromEntries(entries.map((e) => [e.code, e])), [entries]);
  const names = useMemo(() => Object.fromEntries(entries.map((e) => [e.code, e.name])), [entries]);
  const span = daysBetween(START, checkedAt);
  const [metric, setMetric] = useState<Metric>("total");
  const [sel, setSel] = useState("PA");
  const [day, setDay] = useState(span);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const dayIndex = (d: string) => daysBetween(START, d);
  const isLit = (e: Entry) => (is26 ? lit(e) && dayIndex(e.y26.asOf!) <= day : e.y24.total != null);
  const value = (e: Entry) => (is26 ? e.y26[metric] : e.y24[metric]);
  const litCount = entries.filter(isLit).length;

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setDay((d) => {
        if (d >= span) {
          setPlaying(false);
          return span;
        }
        return Math.min(span, d + 3);
      });
    }, 45);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, span]);

  const paint = (code: string): Paint => {
    const e = by[code];
    if (e.status === "na") return { fill: "var(--dark-state)", dotted: true };
    if (!isLit(e)) return { fill: "var(--dark-state)" };
    const v = value(e);
    if (v == null) return { fill: NO_MEASURE, dashed: true };
    return { fill: BAND_FILL[band(v)], opacity: is26 && e.status === "early" ? 0.55 : 1, light: band(v) >= 2 };
  };
  const tip = (code: string) => {
    const e = by[code];
    if (e.status === "na") return STATUS.na;
    if (!isLit(e)) return is26 && lit(e) ? READOUT.future(dateShort(e.y26.asOf)) : STATUS.missing;
    const v = value(e);
    return v == null ? METRIC.none(metric) : `${compact(v)}${is26 ? ` · ${dateShort(e.y26.asOf)}` : ""}`;
  };

  const ticker = is26
    ? entries.filter(isLit).sort((a, b) => dayOf(b.y26.asOf!).getTime() - dayOf(a.y26.asOf!).getTime())
    : entries.filter((e) => e.y24.total != null).sort((a, b) => (b.y24.total ?? 0) - (a.y24.total ?? 0));
  const scrubDate = new Date(dayOf(START).getTime() + day * 864e5).toISOString().slice(0, 10);
  const marks = entries.filter(lit).map((e) => ({ code: e.code, at: dayIndex(e.y26.asOf!) / span }));
  const missing = entries.filter((e) => e.status === "missing").length;

  return (
    <div className={styles.board}>
      <div className="page-head">
        <div>
          <h1>{is26 ? BOARD.title2026 : BOARD.title2024}</h1>
          <p className="dek">{is26 ? BOARD.dek2026 : BOARD.dek2024}</p>
        </div>
        <div className="control">
          <span className="mono-label" id="metric-label">{METRIC.label}</span>
          <div className="seg" role="group" aria-labelledby="metric-label">
            {(["total", "active", "inactive"] as Metric[]).map((m) => (
              <button key={m} type="button" aria-pressed={metric === m} onClick={() => setMetric(m)}>{METRIC[m]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.tickerRow}>
        <span className="mono-label">{is26 ? BOARD.ticker : BOARD.ticker2024}</span>
        <div className={styles.ticker}>
          {ticker.map((e) => (
            <button key={e.code} type="button" className={styles.chip} aria-pressed={sel === e.code} onClick={() => setSel(e.code)} aria-label={e.name}>
              <Flag code={e.code} className={styles.chipFlag} />
              {e.code}
              <em>{is26 ? dateShort(e.y26.asOf).toUpperCase() : compact(e.y24.total)}</em>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.mapCol}>
          <USMap paths={paths} names={names} paint={paint} selected={sel} onPick={setSel} tip={tip} label={BOARD.mapLabel} />
          <ul className={styles.legend} aria-label="Legend">
            {["Under 1M", "1–3M", "3–6M", "6–10M", "10M and over"].map((l, i) => (
              <li key={l}><i style={{ background: BAND_FILL[i] }} />{l}</li>
            ))}
            <li><i style={{ background: "var(--dark-state)", outline: "1px solid var(--dark-edge)" }} />{BOARD.legendNone}</li>
            {is26 && <li><i style={{ background: BAND_FILL[3], opacity: 0.55 }} />{BOARD.legendEarly}</li>}
            <li><i style={{ background: NO_MEASURE, outline: "1px dashed var(--faint)" }} />{METRIC.none(metric).replace("This report has", "Report has")}</li>
          </ul>
        </div>
        <Readout e={by[sel]} edition={edition} metric={metric} lit={isLit(by[sel])} checkedAt={checkedAt} />
      </div>

      {is26 ? (
        <div className={styles.timeline}>
          <button type="button" className={styles.play} onClick={() => { if (!playing && day >= span) setDay(0); setPlaying(!playing); }} aria-label={playing ? BOARD.pause : BOARD.play}>
            {playing ? <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1" width="3" height="10" /><rect x="7" y="1" width="3" height="10" /></svg>
              : <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>}
          </button>
          <div className={styles.track}>
            <label htmlFor="scrub" className={styles.scrubLabel}>{BOARD.through(dateLong(scrubDate))}</label>
            <div className={styles.marks} aria-hidden="true">
              {marks.map((m) => <span key={m.code} style={{ left: `${m.at * 100}%` }} data-on={m.at * span <= day || undefined} title={m.code} />)}
            </div>
            <input id="scrub" type="range" min={0} max={span} value={day} onChange={(e) => { setPlaying(false); setDay(+e.target.value); }} aria-valuetext={dateLong(scrubDate)} />
            <div className={styles.months} aria-hidden="true">
              {["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => {
                const at = daysBetween(START, `2026-${String(i + 2).padStart(2, "0")}-01`) / span;
                return at <= 1 ? <span key={m} style={{ left: `${at * 100}%` }}>{m}</span> : null;
              })}
            </div>
          </div>
          <p className={styles.lit}><b className="num">{litCount}</b>{BOARD.lit(litCount)}</p>
        </div>
      ) : (
        <p className={styles.oneDate}>{BOARD.oneDate}</p>
      )}

      {is26 ? (
        <p className={styles.footnote}>{BOARD.noNational(missing)}</p>
      ) : national && (
        <div className={styles.national}>
          <p className="num">{fmt(national.total)}</p>
          <div>
            <p>{BOARD.national2024(fmt(national.total), fmt(national.jurisdictions))}</p>
            <p className={styles.footnoteInline}>{BOARD.nationalNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Readout({ e, edition, metric, lit: on, checkedAt }: { e: Entry; edition: Edition; metric: Metric; lit: boolean; checkedAt: string }) {
  const is26 = edition === "2026";
  const head = (
    <div className={styles.id}>
      <Flag code={e.code} className={styles.idFlag} />
      <div>
        <h2>{e.name}</h2>
        <p className="mono-label">{is26 ? (e.status === "na" ? STATUS.na : on ? e.y26.source : lit(e) ? READOUT.future(dateShort(e.y26.asOf)) : READOUT.notIn) : "EAC · Nov 5, 2024"}</p>
      </div>
    </div>
  );
  const open = <Link className="link" href={statePath(e.code)}>{READOUT.open(e.name)}</Link>;

  if (e.status === "na") {
    return <aside className={styles.readout} aria-live="polite">{head}<p className={styles.note}>{READOUT.na}</p>{open}</aside>;
  }
  if (is26 && !on) {
    return (
      <aside className={styles.readout} aria-live="polite">
        {head}
        <p className={`${styles.big} ${styles.off}`}>{lit(e) ? READOUT.future(dateShort(e.y26.asOf)) : READOUT.notIn}</p>
        <p className={styles.note}>{lit(e) ? READOUT.futureBody(dateLong(e.y26.asOf)) : READOUT.notInBody(e.name)}</p>
        {!lit(e) && e.y26.note && <p className={styles.note}>{e.y26.note}</p>}
        {open}
      </aside>
    );
  }
  const c = is26 ? e.y26 : e.y24;
  const v = c[metric];
  const split = c.active != null && c.inactive != null;
  return (
    <aside className={styles.readout} aria-live="polite">
      {head}
      <div>
        <p className={`${styles.big} num ${v == null ? styles.off : ""}`}>{v == null ? METRIC.none(metric) : fmt(v)}</p>
        <p className="mono-label">
          {METRIC[metric]}{is26 && metric === "total" && e.y26.derived ? " (active + inactive)" : ""}
          {is26 ? ` · ${dateTypeLabel(e.y26.dateType)} ${dateShort(e.y26.asOf)}` : " · Nov 5, 2024"}
        </p>
      </div>
      {split && (
        <div className={styles.bar} aria-hidden="true">
          <span style={{ width: `${(c.active! / (c.active! + c.inactive!)) * 100}%` }} /><span />
        </div>
      )}
      <dl className={styles.kv}>
        {metric !== "total" && c.total != null && <><dt>{METRIC.total}</dt><dd className="num">{fmt(c.total)}</dd></>}
        {metric !== "active" && c.active != null && <><dt>{METRIC.active}</dt><dd className="num">{fmt(c.active)}</dd></>}
        {metric !== "inactive" && c.inactive != null && <><dt>{METRIC.inactive}</dt><dd className="num">{fmt(c.inactive)}</dd></>}
        <dt>{READOUT.added}</dt>
        <dd>
          {is26
            ? e.y26.agg
              ? <>{AGG.sumOf(e.y26.agg.count, AGG.units[e.y26.agg.unit] ?? e.y26.agg.unit)}. <span className={e.y26.agg.matches ? styles.match : styles.warn}>{e.y26.agg.matches ? AGG.match : AGG.differs(0)}</span></>
              : AGG.statewideOnly
            : AGG.sumOf(e.y24.jurisdictions, e.y24.jurisdictions === 1 ? "local jurisdiction" : "local jurisdictions")}
        </dd>
        {is26 && <><dt>{READOUT.reportAge}</dt><dd>{READOUT.age(daysBetween(e.y26.asOf!, checkedAt))}</dd></>}
        {is26 && <><dt>{READOUT.source}</dt><dd>{e.y26.label}</dd></>}
      </dl>
      {is26 && e.status === "early" && <p className={styles.note}>{READOUT.earlyNote}</p>}
      <p className={styles.note}>{is26 ? e.y26.note : e.y24.note}</p>
      <div className={styles.links}>
        {open}
        {is26 && e.y26.url && <a className="link ext" href={e.y26.url} target="_blank" rel="noopener noreferrer">{READOUT.official}</a>}
      </div>
    </aside>
  );
}
