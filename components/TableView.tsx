"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Flag from "./Flag";
import styles from "./TableView.module.css";
import { AGG, STATUS, TABLE } from "@/lib/copy";
import { REGIONS, csvEscape, dateLong, dateTypeLabel, fmt, statePath } from "@/lib/format";
import type { Edition, Entry } from "@/lib/types";

type Col = { key: string; label: string; num?: boolean; get: (e: Entry) => number | string | null };

export default function TableView({ edition, entries, electionDate, checkedAt }: { edition: Edition; entries: Entry[]; electionDate: string; checkedAt: string }) {
  const is26 = edition === "2026";
  const [q, setQ] = useState("");
  const [region, setRegion] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 }>({ key: "name", dir: 1 });
  const [toast, setToast] = useState("");

  const cols: Col[] = is26
    ? [
        { key: "total", label: TABLE.cols.total, num: true, get: (e) => e.y26.total },
        { key: "active", label: TABLE.cols.active, num: true, get: (e) => e.y26.active },
        { key: "inactive", label: TABLE.cols.inactive, num: true, get: (e) => e.y26.inactive },
        { key: "added", label: TABLE.cols.added, get: (e) => (e.y26.agg ? e.y26.agg.count : null) },
        { key: "date", label: TABLE.cols.date, get: (e) => e.y26.asOf },
        { key: "status", label: TABLE.cols.status, get: (e) => STATUS[e.status] },
      ]
    : [
        { key: "total", label: TABLE.cols.total, num: true, get: (e) => e.y24.total },
        { key: "active", label: TABLE.cols.active, num: true, get: (e) => e.y24.active },
        { key: "inactive", label: TABLE.cols.inactive, num: true, get: (e) => e.y24.inactive },
        { key: "jur", label: TABLE.cols.jurisdictions, num: true, get: (e) => e.y24.jurisdictions },
      ];

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = entries.filter((e) => (!region || e.region === region) && (!needle || e.name.toLowerCase().includes(needle) || e.code.toLowerCase() === needle));
    const col = cols.find((c) => c.key === sort.key);
    return list.sort((a, b) => {
      if (!col) return a.name.localeCompare(b.name) * sort.dir;
      const x = col.get(a), y = col.get(b);
      if (x == null && y == null) return a.name.localeCompare(b.name);
      if (x == null) return 1; // blanks always last
      if (y == null) return -1;
      return (typeof x === "number" ? x - (y as number) : String(x).localeCompare(String(y))) * sort.dir;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, q, region, sort, edition]);

  const toggle = (key: string, num?: boolean) =>
    setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: num ? -1 : 1 }));
  const aria = (key: string) => (sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none");

  function download() {
    const head = is26
      ? ["state", "abbreviation", "region", "total", "active", "inactive", "status", "report_date", "date_type", "source", "source_url", "total_derived", "summed_from", "summed_units", "election_date", "last_checked", "note"]
      : ["state", "abbreviation", "region", "total", "active", "inactive", "jurisdictions_summed", "source", "election_date", "note"];
    const body = rows.map((e) =>
      is26
        ? [e.name, e.code, e.region, e.y26.total, e.y26.active, e.y26.inactive, STATUS[e.status], e.y26.asOf, e.y26.dateType, e.y26.source, e.y26.url, e.y26.derived ? "yes" : "no", e.y26.agg?.count, e.y26.agg ? AGG.units[e.y26.agg.unit] : "", electionDate, checkedAt, e.y26.note]
        : [e.name, e.code, e.region, e.y24.total, e.y24.active, e.y24.inactive, e.y24.jurisdictions, "EAC EAVS 2024 v2.0", "2024-11-05", e.y24.note],
    );
    const csv = "﻿" + [head, ...body].map((r) => r.map(csvEscape).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `register-atlas-${edition}.csv` });
    a.click();
    URL.revokeObjectURL(url);
    setToast(TABLE.downloaded(rows.length));
    setTimeout(() => setToast(""), 3500);
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{TABLE.title}</h1>
          <p className="dek">{TABLE.dek}</p>
        </div>
      </div>
      <div className={styles.tools}>
        <label className={styles.field}>
          <span className="mono-label">{TABLE.search}</span>
          <input id="table-search" type="search" value={q} placeholder={TABLE.searchHint} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label className={styles.field}>
          <span className="mono-label">{TABLE.region}</span>
          <select id="table-region" value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">{TABLE.allRegions}</option>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        <p className={styles.count} aria-live="polite">{TABLE.rows(rows.length)}</p>
        <button type="button" className={styles.dl} onClick={download} disabled={!rows.length}>{TABLE.download}</button>
      </div>
      <p className={styles.swipe}>{TABLE.swipe}</p>
      {rows.length === 0 ? (
        <div className={styles.empty}>
          <p>{TABLE.empty(q)}</p>
          <button type="button" className="link" onClick={() => { setQ(""); setRegion(""); }}>{TABLE.clear}</button>
        </div>
      ) : (
        <div className="scroll-x">
          <table className={`data ${styles.table}`}>
            <thead>
              <tr>
                <th scope="col" aria-sort={aria("name")} className={styles.sticky}>
                  <button type="button" onClick={() => toggle("name")}>{TABLE.cols.state}</button>
                </th>
                {cols.map((c) => (
                  <th key={c.key} scope="col" className={c.num ? "n" : ""} aria-sort={aria(c.key)}>
                    <button type="button" onClick={() => toggle(c.key, c.num)}>{c.label}</button>
                  </th>
                ))}
                <th scope="col">{is26 ? TABLE.cols.source : "Note"}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.code}>
                  <th scope="row" className={styles.sticky}>
                    <Link href={statePath(e.code)} className={styles.state}>
                      <Flag code={e.code} className={styles.flag} />
                      <span>{e.name}</span>
                      <span className={styles.abbr}>{e.code}</span>
                    </Link>
                  </th>
                  {is26 ? (
                    <>
                      <Num v={e.y26.total} derived={e.y26.derived} />
                      <Num v={e.y26.active} />
                      <Num v={e.y26.inactive} />
                      <td>{e.y26.agg ? <span className={e.y26.agg.matches ? styles.ok : ""}>{e.y26.agg.count} {AGG.units[e.y26.agg.unit]}{e.y26.agg.matches ? " ✓" : ""}</span> : <span className="blank">{e.status === "ok" || e.status === "early" ? "Statewide" : ""}</span>}</td>
                      <td className={styles.nowrap}>{e.y26.asOf ? <>{dateLong(e.y26.asOf)}<br /><span className="blank">{dateTypeLabel(e.y26.dateType)}</span></> : ""}</td>
                      <td><span className={`chip ${e.status}`}>{STATUS[e.status]}</span></td>
                      <td className={styles.src}>{e.y26.url ? <a className="link ext" href={e.y26.url} target="_blank" rel="noopener noreferrer">{e.y26.source}</a> : <span className="blank">{e.y26.source ?? ""}</span>}</td>
                    </>
                  ) : (
                    <>
                      <Num v={e.y24.total} />
                      <Num v={e.y24.active} />
                      <Num v={e.y24.inactive} />
                      <Num v={e.y24.jurisdictions} />
                      <td className={styles.src}><span className="blank">{e.y24.note}</span></td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className={styles.toast} role="status">{toast}</p>
    </div>
  );
}

function Num({ v, derived }: { v: number | null; derived?: boolean }) {
  return (
    <td className="n">
      {v == null ? <span className="sr-only">No figure</span> : <>{fmt(v)}{derived && <abbr title={AGG.derived} className="blank"> *</abbr>}</>}
    </td>
  );
}
