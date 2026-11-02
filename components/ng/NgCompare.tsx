"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnnouncedChip, TagChip } from "./Tags";
import styles from "../Compare.module.css";
import { NG_AGG, NG_COMPARE, NG_STATUS } from "@/lib/copy-ng";
import { dateLong, fmt } from "@/lib/format";
import { ngDateType, ngStatePath } from "@/lib/ng-format";
import type { NgEntry } from "@/lib/ng-types";

const STARTER = ["LA", "KN", "OS"];

export default function NgCompare({ entries }: { entries: NgEntry[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const by = Object.fromEntries(entries.map((e) => [e.code, e]));
  const raw = params.get("s");
  const picked = (raw === null ? STARTER : raw.split(",").map((c) => c.trim().toUpperCase()).filter((c) => by[c])).slice(0, 4);
  const set = (codes: string[]) => router.replace(`${path}?s=${codes.join(",").toLowerCase()}`, { scroll: false });
  const list = picked.map((c) => by[c]);

  const row = (label: string, cell: (e: NgEntry) => React.ReactNode, num = false) => (
    <tr>
      <th scope="row">{label}</th>
      {list.map((e) => <td key={e.code} className={num ? "n" : ""}>{cell(e)}</td>)}
    </tr>
  );
  const n = (v: number | null) => (v == null ? <span className="sr-only">No figure</span> : fmt(v));
  const p = (v: number | null) => (v == null ? <span className="sr-only">No figure</span> : `${v.toFixed(1)}%`);

  return (
    <div>
      <div className="page-head"><div><h1>{NG_COMPARE.title}</h1><p className="dek">{NG_COMPARE.dek}</p></div></div>
      <div className={styles.picker}>
        <label className={styles.field}>
          <span className="mono-label">{NG_COMPARE.add}</span>
          <select id="compare-add" value="" disabled={picked.length >= 4} onChange={(e) => e.target.value && set([...picked, e.target.value])}>
            <option value="">{NG_COMPARE.addPlaceholder}</option>
            {entries.filter((e) => !picked.includes(e.code)).map((e) => <option key={e.code} value={e.code}>{e.name}</option>)}
          </select>
        </label>
        {picked.length >= 4 && <p className={styles.limit}>{NG_COMPARE.limit}</p>}
      </div>

      {list.length === 0 ? (
        <p className={styles.empty}>{NG_COMPARE.empty}</p>
      ) : (
        <div className="scroll-x">
          <table className={`data ${styles.table}`}>
            <thead>
              <tr>
                <td />
                {list.map((e) => (
                  <th key={e.code} scope="col" className={styles.col}>
                    <div className={styles.head}>
                      <span className="mono-label">{e.code}</span>
                      <Link href={ngStatePath(e.code)}>{e.name}</Link>
                      <button type="button" className={styles.remove} aria-label={NG_COMPARE.remove(e.name)} onClick={() => set(picked.filter((c) => c !== e.code))}>×</button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className={styles.section}><th colSpan={list.length + 1} scope="rowgroup">{NG_COMPARE.section2027}</th></tr>
              {row(NG_COMPARE.rows.status, (e) => (e.status === "announced" ? <AnnouncedChip /> : <span className={`chip ${e.status}`}>{NG_STATUS[e.status]}</span>))}
              {row(NG_COMPARE.rows.registered, (e) => n(e.y27.registered), true)}
              {row(NG_COMPARE.rows.collected, (e) => n(e.y27.collected), true)}
              {row(NG_COMPARE.rows.uncollected, (e) => n(e.y27.uncollected), true)}
              {row(NG_COMPARE.rows.added, (e) => (e.y27.agg ? NG_AGG.sumOf(e.y27.agg.count) : e.y27.registered != null ? "Statewide figure" : ""))}
              {row(NG_COMPARE.rows.date, (e) => (e.y27.asOf ? <>{dateLong(e.y27.asOf)}<br /><span className="blank">{ngDateType(e.y27.dateType)}</span></> : ""))}
              {row(NG_COMPARE.rows.tags, (e) => <div className="tags">{e.y27.tags.map((t, i) => <TagChip key={i} tag={t} withMetric />)}</div>)}
              {row(NG_COMPARE.rows.source, (e) => (e.y27.url ? <a className="link ext" href={e.y27.url} target="_blank" rel="noopener noreferrer">{e.y27.source}</a> : ""))}
              <tr className={styles.section}><th colSpan={list.length + 1} scope="rowgroup">{NG_COMPARE.section2023}</th></tr>
              {row(NG_COMPARE.rows.registered, (e) => n(e.y23.registered), true)}
              {row(NG_COMPARE.rows.collected, (e) => n(e.y23.collected), true)}
              {row(NG_COMPARE.rows.pct, (e) => p(e.y23.collectedPct), true)}
              {row(NG_COMPARE.rows.uncollected, (e) => n(e.y23.uncollected), true)}
              {row(NG_COMPARE.rows.tags, (e) => <div className="tags">{e.y23.tags.map((t, i) => <TagChip key={i} tag={t} />)}</div>)}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

