"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnnouncedChip, TagChip } from "./Tags";
import styles from "../TableView.module.css";
import { NG_STATUS, NG_TABLE } from "@/lib/copy-ng";
import { csvEscape, dateLong, fmt } from "@/lib/format";
import { ZONES, ngDateType, ngStatePath, pct } from "@/lib/ng-format";
import type { NgEdition, NgEntry } from "@/lib/ng-types";

type Col = { key: string; label: string; num?: boolean; get: (e: NgEntry) => number | string | null };

export default function NgTable({ edition, entries, source2023 }: { edition: NgEdition; entries: NgEntry[]; source2023: string }) {
  const is27 = edition === "2027";
  const [q, setQ] = useState("");
  const [zone, setZone] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 }>({ key: "name", dir: 1 });
  const [toast, setToast] = useState("");
  const c = (e: NgEntry) => (is27 ? e.y27 : e.y23);
  const share = (e: NgEntry) => (is27 ? pct(e.y27.collected, e.y27.registered) : e.y23.collectedPct);

  const cols: Col[] = [
    { key: "registered", label: NG_TABLE.cols.registered, num: true, get: (e) => c(e).registered },
    { key: "collected", label: NG_TABLE.cols.collected, num: true, get: (e) => c(e).collected },
    { key: "pct", label: NG_TABLE.cols.pct, num: true, get: share },
    { key: "uncollected", label: NG_TABLE.cols.uncollected, num: true, get: (e) => c(e).uncollected },
    ...(is27
      ? [
          { key: "status", label: NG_TABLE.cols.status, get: (e: NgEntry) => NG_STATUS[e.status] },
          { key: "date", label: NG_TABLE.cols.date, get: (e: NgEntry) => e.y27.asOf },
        ]
      : []),
    { key: "tags", label: NG_TABLE.cols.tags, get: (e) => c(e).tags.length || null },
  ];

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = entries.filter((e) => (!zone || e.zone === zone) && (!needle || e.name.toLowerCase().includes(needle) || e.code.toLowerCase() === needle));
    const col = cols.find((x) => x.key === sort.key);
    return list.sort((a, b) => {
      if (!col) return a.name.localeCompare(b.name) * sort.dir;
      const x = col.get(a), y = col.get(b);
      if (x == null && y == null) return a.name.localeCompare(b.name);
      if (x == null) return 1; // blanks always last
      if (y == null) return -1;
      return (typeof x === "number" ? x - (y as number) : String(x).localeCompare(String(y))) * sort.dir;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, q, zone, sort, edition]);

  const toggle = (key: string, num?: boolean) => setSort((s) => (s.key === key ? { key, dir: (s.dir * -1) as 1 | -1 } : { key, dir: num ? -1 : 1 }));
  const aria = (key: string) => (sort.key === key ? (sort.dir === 1 ? "ascending" : "descending") : "none");

  function download() {
    const head = ["state", "code", "zone", "registered", "collected", "uncollected", "collected_pct", ...(is27 ? ["status", "date", "date_type", "source", "source_url", "summed_polling_units"] : ["source"]), "tags", "note"];
    const body = rows.map((e) => {
      const x = c(e);
      const tags = x.tags.map((t) => t.text).join(" | ");
      const sh = share(e);
      return [e.name, e.code, e.zone, x.registered, x.collected, x.uncollected, sh == null ? "" : sh.toFixed(1),
        ...(is27 ? [NG_STATUS[e.status], e.y27.asOf, e.y27.dateType, e.y27.source, e.y27.url, e.y27.agg?.count] : [source2023]),
        tags, is27 ? e.y27.note : ""];
    });
    const csv = "﻿" + [head, ...body].map((r) => r.map(csvEscape).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `register-atlas-nigeria-${edition}.csv` });
    a.click();
    URL.revokeObjectURL(url);
    setToast(NG_TABLE.downloaded(rows.length));
    setTimeout(() => setToast(""), 3500);
  }

  return (
    <div>
      <div className="page-head"><div><h1>{NG_TABLE.title}</h1><p className="dek">{NG_TABLE.dek}</p></div></div>
      <div className={styles.tools}>
        <label className={styles.field}>
          <span className="mono-label">{NG_TABLE.search}</span>
          <input id="table-search" type="search" value={q} placeholder={NG_TABLE.searchHint} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label className={styles.field}>
          <span className="mono-label">{NG_TABLE.zone}</span>
          <select id="table-zone" value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="">{NG_TABLE.allZones}</option>
            {ZONES.map((z) => <option key={z}>{z}</option>)}
          </select>
        </label>
        <p className={styles.count} aria-live="polite">{NG_TABLE.rows(rows.length)}</p>
        <button type="button" className={styles.dl} onClick={download} disabled={!rows.length}>{NG_TABLE.download}</button>
      </div>
      <p className={styles.swipe}>{NG_TABLE.swipe}</p>
      {rows.length === 0 ? (
        <div className={styles.empty}>
          <p>{NG_TABLE.empty(q)}</p>
          <button type="button" className="link" onClick={() => { setQ(""); setZone(""); }}>{NG_TABLE.clear}</button>
        </div>
      ) : (
        <div className="scroll-x">
          <table className={`data ${styles.table}`}>
            <thead>
              <tr>
                <th scope="col" aria-sort={aria("name")} className={styles.sticky}><button type="button" onClick={() => toggle("name")}>{NG_TABLE.cols.state}</button></th>
                {cols.map((col) => (
                  <th key={col.key} scope="col" className={col.num ? "n" : ""} aria-sort={aria(col.key)}>
                    <button type="button" onClick={() => toggle(col.key, col.num)}>{col.label}</button>
                  </th>
                ))}
                {is27 && <th scope="col">{NG_TABLE.cols.source}</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => {
                const x = c(e);
                const sh = share(e);
                return (
                  <tr key={e.code}>
                    <th scope="row" className={styles.sticky}>
                      <Link href={ngStatePath(e.code)} className={styles.state}>
                        <span className={styles.abbr}>{e.code}</span>
                        <span>{e.name}</span>
                      </Link>
                    </th>
                    <Num v={x.registered} />
                    <Num v={x.collected} />
                    <td className="n">{sh == null ? <span className="sr-only">No figure</span> : `${sh.toFixed(1)}%`}</td>
                    <Num v={x.uncollected} />
                    {is27 && <td>{e.status === "announced" ? <AnnouncedChip /> : <span className={`chip ${e.status}`}>{NG_STATUS[e.status]}</span>}</td>}
                    {is27 && <td className={styles.nowrap}>{e.y27.asOf ? <>{dateLong(e.y27.asOf)}<br /><span className="blank">{ngDateType(e.y27.dateType)}</span></> : ""}</td>}
                    <td><span className={styles.tagCell}>{x.tags.map((t, i) => <TagChip key={i} tag={t} withMetric={x.tags.length > 1} />)}</span></td>
                    {is27 && <td className={styles.src}>{e.y27.url ? <a className="link ext" href={e.y27.url} target="_blank" rel="noopener noreferrer">{e.y27.label}</a> : ""}</td>}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className={styles.toast} role="status">{toast}</p>
    </div>
  );
}

function Num({ v }: { v: number | null }) {
  return <td className="n">{v == null ? <span className="sr-only">No figure</span> : fmt(v)}</td>;
}
