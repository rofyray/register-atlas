"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { Postmark, Stamp, hasStamp } from "./Stamp";
import styles from "./Album.module.css";
import { AGG, ALBUM, METRIC, READOUT, STATUS } from "@/lib/copy";
import { REGIONS, band, dateLong, dateTypeLabel, dayOf, fmt, headline, statePath } from "@/lib/format";
import type { Edition, Entry } from "@/lib/types";

type Arrange = "region" | "date" | "size" | "name";
type Filter = "all" | "stamped" | "empty";

export default function Album({ edition, entries }: { edition: Edition; entries: Entry[] }) {
  const is26 = edition === "2026";
  const [arrange, setArrange] = useState<Arrange>("region");
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState("PA");
  const panel = useRef<HTMLElement>(null);
  const pick = (code: string) => {
    setSel(code);
    // On narrow screens the detail sits below the album, so bring it into view.
    if (window.matchMedia("(max-width: 920px)").matches) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const count = (e: Entry) => (is26 ? headline(e.y26)[1] : e.y24.total);

  const groups = useMemo(() => {
    const list = entries.filter((e) => filter === "all" || (filter === "stamped") === hasStamp(e, edition));
    const bySize = (a: Entry, b: Entry) => (count(b) ?? -1) - (count(a) ?? -1) || a.name.localeCompare(b.name);
    if (arrange === "name") return [{ label: "", items: list }];
    if (arrange === "region") return REGIONS.map((r) => ({ label: r, items: list.filter((e) => e.region === r) }));
    if (arrange === "size") {
      const g = [4, 3, 2, 1, 0].map((k) => ({ label: ALBUM.sizeGroups[k], items: list.filter((e) => band(count(e)) === k).sort(bySize) }));
      return [...g, { label: is26 ? ALBUM.dateGroups.none : ALBUM.noCount, items: list.filter((e) => count(e) == null) }];
    }
    if (!is26) return [{ label: "November 5, 2024", items: list }];
    const d = (e: Entry) => e.y26.asOf ?? "";
    const has = (e: Entry) => hasStamp(e, edition);
    const newest = (a: Entry, b: Entry) => dayOf(d(b)).getTime() - dayOf(d(a)).getTime();
    return [
      { label: ALBUM.dateGroups.oct2, items: list.filter((e) => has(e) && d(e) >= "2026-10-16").sort(newest) },
      { label: ALBUM.dateGroups.oct1, items: list.filter((e) => has(e) && d(e) >= "2026-10" && d(e) < "2026-10-16").sort(newest) },
      { label: ALBUM.dateGroups.sep, items: list.filter((e) => has(e) && d(e) >= "2026-09" && d(e) < "2026-10").sort(newest) },
      { label: ALBUM.dateGroups.early, items: list.filter((e) => has(e) && d(e) < "2026-09").sort(newest) },
      { label: ALBUM.dateGroups.none, items: list.filter((e) => !has(e)) },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, arrange, filter, edition]);

  const stamped = entries.filter((e) => hasStamp(e, edition)).length;
  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const e = entries.find((x) => x.code === sel)!;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{ALBUM.title}</h1>
          <p className="dek">{is26 ? ALBUM.dek2026 : ALBUM.dek2024}</p>
        </div>
        <p className={styles.counter}><b className="num">{stamped}</b> of 51 stamps</p>
      </div>
      <div className={styles.controls}>
        <div className="control">
          <span className="mono-label" id="arr">{ALBUM.arrange}</span>
          <div className="seg" role="group" aria-labelledby="arr">
            {(Object.keys(ALBUM.arrangeBy) as Arrange[]).filter((a) => is26 || a !== "date").map((a) => (
              <button key={a} type="button" aria-pressed={arrange === a} onClick={() => setArrange(a)}>{ALBUM.arrangeBy[a]}</button>
            ))}
          </div>
        </div>
        <div className="control">
          <span className="mono-label" id="flt">{ALBUM.show}</span>
          <div className="seg" role="group" aria-labelledby="flt">
            {(Object.keys(ALBUM.filters) as Filter[]).map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{ALBUM.filters[f]}</button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.page}>
          {shown === 0 && (
            <p className={styles.empty}>{ALBUM.empty} <button type="button" className="link" onClick={() => setFilter("all")}>{ALBUM.showAll}</button></p>
          )}
          {groups.filter((g) => g.items.length).map((g) => (
            <section key={g.label || "all"} className={styles.strip}>
              {g.label && <h2 className={styles.stripHead}><span>{g.label}</span><span>{g.items.filter((x) => hasStamp(x, edition)).length} of {g.items.length}</span></h2>}
              <div className={styles.grid}>
                {g.items.map((x) => (
                  <button key={x.code} type="button" className={styles.cell} aria-pressed={sel === x.code} onClick={() => pick(x.code)}
                    aria-label={`${x.name}: ${hasStamp(x, edition) ? fmt(count(x)) : x.status === "na" ? STATUS.na : STATUS.missing}`}>
                    <Stamp e={x} edition={edition} />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className={styles.detail} aria-live="polite" ref={panel}>
          <div className={styles.hero}>
            <Stamp e={e} edition={edition} size="lg" />
            {hasStamp(e, edition) && <div className={styles.pm}><Postmark e={e} edition={edition} /></div>}
          </div>
          <div>
            <h2 className={styles.name}>{e.name}</h2>
            <p className={styles.from}>
              {e.status === "na" ? READOUT.na : is26 ? (hasStamp(e, edition) ? ALBUM.from(e.y26.source ?? "") : STATUS.missing) : ALBUM.from("U.S. Election Assistance Commission")}
            </p>
          </div>
          {hasStamp(e, edition) ? <Detail e={e} edition={edition} /> : e.status !== "na" && <p className={styles.note}>{READOUT.notInBody(e.name)}</p>}
          <Link className="link" href={statePath(e.code)}>{READOUT.open(e.name)}</Link>
        </aside>
      </div>
    </div>
  );
}

function Detail({ e, edition }: { e: Entry; edition: Edition }) {
  const is26 = edition === "2026";
  const c = is26 ? e.y26 : e.y24;
  const [m, v] = headline(c);
  return (
    <>
      <div>
        <p className={`${styles.fig} num`}>{fmt(v)}</p>
        <p className="mono-label">{m === "total" ? METRIC.long.total : `${METRIC.long.active}; no total in this report`}</p>
      </div>
      <dl className={styles.rows}>
        {c.active != null && m !== "active" && <><dt>{METRIC.active}</dt><dd className="num">{fmt(c.active)}</dd></>}
        {c.inactive != null && <><dt>{METRIC.inactive}</dt><dd className="num">{fmt(c.inactive)}</dd></>}
        <dt>{READOUT.added}</dt>
        <dd>{is26 ? (e.y26.agg ? `${AGG.sumOf(e.y26.agg.count, AGG.units[e.y26.agg.unit])}. ${e.y26.agg.matches ? AGG.match : ""}` : AGG.statewideOnly) : AGG.sumOf(e.y24.jurisdictions, "local jurisdictions")}</dd>
        {is26 && <><dt>Postmark</dt><dd>{dateTypeLabel(e.y26.dateType)} {dateLong(e.y26.asOf)}</dd></>}
        {is26 && <><dt>Report</dt><dd>{e.y26.label}</dd></>}
      </dl>
      {is26 && e.status === "early" && <p className={styles.note}><b>{ALBUM.earlyMark}.</b> {READOUT.earlyNote}</p>}
    </>
  );
}
