"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Flag from "./Flag";
import styles from "./Compare.module.css";
import { AGG, COMPARE, STATUS } from "@/lib/copy";
import { dateLong, dateTypeLabel, fmt, statePath } from "@/lib/format";
import type { Entry } from "@/lib/types";

const STARTER = ["PA", "VA", "AZ"];

export default function Compare({ entries }: { entries: Entry[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const by = Object.fromEntries(entries.map((e) => [e.code, e]));
  const raw = params.get("s");
  const picked = (raw === null ? STARTER : raw.split(",").map((c) => c.trim().toUpperCase()).filter((c) => by[c])).slice(0, 4);
  const set = (codes: string[]) => router.replace(`${path}?s=${codes.join(",").toLowerCase()}`, { scroll: false });
  const list = picked.map((c) => by[c]);

  const row = (label: string, cell: (e: Entry) => React.ReactNode, num = false) => (
    <tr>
      <th scope="row">{label}</th>
      {list.map((e) => <td key={e.code} className={num ? "n" : ""}>{cell(e)}</td>)}
    </tr>
  );
  const n = (v: number | null) => (v == null ? <span className="sr-only">No figure</span> : fmt(v));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{COMPARE.title}</h1>
          <p className="dek">{COMPARE.dek}</p>
        </div>
      </div>
      <div className={styles.picker}>
        <label className={styles.field}>
          <span className="mono-label">{COMPARE.add}</span>
          <select id="compare-add" value="" disabled={picked.length >= 4} onChange={(e) => e.target.value && set([...picked, e.target.value])}>
            <option value="">{COMPARE.addPlaceholder}</option>
            {entries.filter((e) => !picked.includes(e.code)).map((e) => <option key={e.code} value={e.code}>{e.name}</option>)}
          </select>
        </label>
        {picked.length >= 4 && <p className={styles.limit}>{COMPARE.limit}</p>}
      </div>

      {list.length === 0 ? (
        <p className={styles.empty}>{COMPARE.empty}</p>
      ) : (
        <div className="scroll-x">
          <table className={`data ${styles.table}`}>
            <thead>
              <tr>
                <td />
                {list.map((e) => (
                  <th key={e.code} scope="col" className={styles.col}>
                    <div className={styles.head}>
                      <Flag code={e.code} className={styles.flag} />
                      <Link href={statePath(e.code)}>{e.name}</Link>
                      <button type="button" className={styles.remove} aria-label={COMPARE.remove(e.name)} onClick={() => set(picked.filter((c) => c !== e.code))}>×</button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className={styles.section}><th colSpan={list.length + 1} scope="rowgroup">{COMPARE.section2026}</th></tr>
              {row(COMPARE.rows.status, (e) => <span className={`chip ${e.status}`}>{STATUS[e.status]}</span>)}
              {row(COMPARE.rows.total, (e) => n(e.y26.total), true)}
              {row(COMPARE.rows.active, (e) => n(e.y26.active), true)}
              {row(COMPARE.rows.inactive, (e) => n(e.y26.inactive), true)}
              {row(COMPARE.rows.added, (e) => (e.y26.agg ? AGG.sumOf(e.y26.agg.count, AGG.units[e.y26.agg.unit]) : e.y26.total != null || e.y26.active != null ? "Statewide figure" : ""))}
              {row(COMPARE.rows.date, (e) => (e.y26.asOf ? <>{dateLong(e.y26.asOf)}<br /><span className="blank">{dateTypeLabel(e.y26.dateType)}</span></> : ""))}
              {row(COMPARE.rows.source, (e) => (e.y26.url ? <a className="link ext" href={e.y26.url} target="_blank" rel="noopener noreferrer">{e.y26.source}</a> : ""))}
              <tr className={styles.section}><th colSpan={list.length + 1} scope="rowgroup">{COMPARE.section2024}</th></tr>
              {row(COMPARE.rows.t24, (e) => n(e.y24.total), true)}
              {row(COMPARE.rows.a24, (e) => n(e.y24.active), true)}
              {row(COMPARE.rows.i24, (e) => n(e.y24.inactive), true)}
              {row(COMPARE.rows.j24, (e) => n(e.y24.jurisdictions), true)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
