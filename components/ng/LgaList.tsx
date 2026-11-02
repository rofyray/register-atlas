"use client";
import { useState } from "react";
import styles from "../JurisdictionList.module.css";
import { NG_AGG } from "@/lib/copy-ng";
import { fmt } from "@/lib/format";
import type { Check, Lga, NgMetric } from "@/lib/ng-types";

const FIRST = 12;
const COLS: NgMetric[] = ["registered", "collected", "uncollected"];

/** Every local government area, summed from polling units, with our total and INEC's printed total. */
export default function LgaList({ rows, check, units, caption }: { rows: Lga[]; check: Record<NgMetric, Check>; units: number; caption: string }) {
  const [all, setAll] = useState(false);
  const [by, setBy] = useState<"registered" | "name">("registered");
  const sorted = [...rows].sort((a, b) => (by === "name" ? a.name.localeCompare(b.name) : (b.registered ?? 0) - (a.registered ?? 0)));
  const shown = all ? sorted : sorted.slice(0, FIRST);
  const max = Math.max(...rows.map((r) => r.registered ?? 0), 1);
  const total = check.registered.sum;

  return (
    <div className={styles.box}>
      <div className={styles.bar}>
        <div className="seg" role="group" aria-label="Sort">
          <button type="button" aria-pressed={by === "registered"} onClick={() => setBy("registered")}>Largest first</button>
          <button type="button" aria-pressed={by === "name"} onClick={() => setBy("name")}>A to Z</button>
        </div>
      </div>
      <div className="scroll-x">
        <table className="data">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{NG_AGG.columns.name}</th>
              <th scope="col" className="n">{NG_AGG.columns.units}</th>
              {COLS.map((m) => <th key={m} scope="col" className="n">{NG_AGG.columns[m]}</th>)}
              <th scope="col" className={styles.shareCol}>{NG_AGG.columns.share}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.name}>
                <th scope="row" className={styles.name}>{r.name}</th>
                <td className="n">{fmt(r.units)}</td>
                {COLS.map((m) => <td key={m} className="n">{fmt(r[m])}</td>)}
                <td className={styles.shareCol}>
                  <span className={styles.track}><span style={{ width: `${((r.registered ?? 0) / max) * 100}%` }} /></span>
                  <span className={styles.pct}>{(((r.registered ?? 0) / total) * 100).toFixed(1)}%</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={styles.sum}>
              <th scope="row">{NG_AGG.sumRow} · {rows.length} LGAs</th>
              <td className="n">{fmt(units)}</td>
              {COLS.map((m) => <td key={m} className="n">{fmt(check[m].sum)}</td>)}
              <td className={styles.shareCol} />
            </tr>
            <tr className={styles.pub}>
              <th scope="row">{NG_AGG.publishedRow}</th>
              <td className="n" />
              {COLS.map((m) => (
                <td key={m} className="n">
                  {fmt(check[m].published)} <span className={check[m].difference ? styles.warn : styles.ok}>{check[m].difference ? "≠" : "✓"}</span>
                </td>
              ))}
              <td className={styles.shareCol} />
            </tr>
          </tfoot>
        </table>
      </div>
      {rows.length > FIRST && (
        <button type="button" className={styles.more} onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? NG_AGG.showFewer : NG_AGG.showAll(rows.length)}
        </button>
      )}
    </div>
  );
}
