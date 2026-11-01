"use client";
import { useState } from "react";
import styles from "./JurisdictionList.module.css";
import { AGG } from "@/lib/copy";
import { fmt } from "@/lib/format";
import type { Counts, Jurisdiction, Metric } from "@/lib/types";

type Props = { rows: Jurisdiction[]; sum: Counts; published?: Partial<Record<Metric, number>>; unit: string; caption: string };

const FIRST = 12;

/** Every county or local jurisdiction, our sum underneath, and the state's own figure to check against. */
export default function JurisdictionList({ rows, sum, published, unit, caption }: Props) {
  const [all, setAll] = useState(false);
  const [by, setBy] = useState<"total" | "name">("total");
  const sorted = [...rows].sort((a, b) => (by === "name" ? a.name.localeCompare(b.name) : (b.total ?? -1) - (a.total ?? -1)));
  const shown = all ? sorted : sorted.slice(0, FIRST);
  const max = Math.max(...rows.map((r) => r.total ?? 0), 1);
  const hasStatus = rows.some((r) => r.active != null || r.inactive != null);
  const cell = (v: number | null) => (v == null ? <span className="blank">{AGG.unavailable}</span> : fmt(v));

  return (
    <div className={styles.box}>
      <div className={styles.bar}>
        <div className="seg" role="group" aria-label="Sort">
          <button type="button" aria-pressed={by === "total"} onClick={() => setBy("total")}>Largest first</button>
          <button type="button" aria-pressed={by === "name"} onClick={() => setBy("name")}>A to Z</button>
        </div>
      </div>
      <div className="scroll-x">
        <table className="data">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{AGG.columns.name}</th>
              <th scope="col" className="n">{AGG.columns.total}</th>
              {hasStatus && <th scope="col" className="n">{AGG.columns.active}</th>}
              {hasStatus && <th scope="col" className="n">{AGG.columns.inactive}</th>}
              <th scope="col" className={styles.shareCol}>{AGG.columns.share}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={r.name + i}>
                <th scope="row" className={styles.name}>{r.name}</th>
                <td className="n">{cell(r.total)}</td>
                {hasStatus && <td className="n">{cell(r.active)}</td>}
                {hasStatus && <td className="n">{cell(r.inactive)}</td>}
                <td className={styles.shareCol}>
                  <span className={styles.track}><span style={{ width: `${((r.total ?? 0) / max) * 100}%` }} /></span>
                  <span className={styles.pct}>{sum.total ? (((r.total ?? 0) / sum.total) * 100).toFixed(1) + "%" : ""}</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className={styles.sum}>
              <th scope="row">{AGG.sumRow} · {rows.length.toLocaleString("en-US")} {unit}</th>
              <td className="n">{cell(sum.total)}</td>
              {hasStatus && <td className="n">{cell(sum.active)}</td>}
              {hasStatus && <td className="n">{cell(sum.inactive)}</td>}
              <td className={styles.shareCol} />
            </tr>
            {published && (
              <tr className={styles.pub}>
                <th scope="row">{AGG.publishedRow}</th>
                {(["total", ...(hasStatus ? ["active", "inactive"] : [])] as Metric[]).map((m) => (
                  <td key={m} className="n">
                    {published[m] == null ? "" : <>{fmt(published[m]!)} <span className={published[m] === sum[m] ? styles.ok : styles.warn}>{published[m] === sum[m] ? "✓" : "≠"}</span></>}
                  </td>
                ))}
                <td className={styles.shareCol} />
              </tr>
            )}
          </tfoot>
        </table>
      </div>
      {rows.length > FIRST && (
        <button type="button" className={styles.more} onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? AGG.showFewer : AGG.showAll(rows.length)}
        </button>
      )}
    </div>
  );
}
