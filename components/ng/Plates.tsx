"use client";
import Link from "next/link";
import { useState } from "react";
import { AnnouncedChip, TagBoxes } from "./Tags";
import styles from "./Plates.module.css";
import { NG_METRIC, NG_PLATES, NG_READOUT, NG_STATUS } from "@/lib/copy-ng";
import { dateLong, fmt } from "@/lib/format";
import { ZONES, ngBand, ngDateType, ngLit, ngStatePath, pct } from "@/lib/ng-format";
import type { NgEdition, NgEntry } from "@/lib/ng-types";

type Arrange = "zone" | "size" | "name";
type Filter = "all" | "plated" | "blank";

const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

function postmark(e: NgEntry, is27: boolean): [string, string, string] {
  if (!is27) return ["INEC", "JAN", "2023"];
  const [y, m, d] = (e.y27.asOf ?? "").split("-");
  return [e.status === "announced" ? "ANNOUNCED" : "INEC", `${MON[+m - 1]}${d ? ` ${+d}` : ""}`, y];
}

/** One state on a stylized number plate: name, register count, slogan, and a postmark for the source date. */
export function Plate({ e, is27, size = "sm" }: { e: NgEntry; is27: boolean; size?: "sm" | "lg" }) {
  const on = is27 ? ngLit(e) : true;
  const v = is27 ? e.y27.registered : e.y23.registered;
  const [a, b, c] = postmark(e, is27);
  return (
    <span className={styles.plate} data-size={size} data-blank={!on || undefined} data-kind={is27 ? e.status : "ok"}>
      <span className={styles.bands} aria-hidden="true"><i /><i /><i /></span>
      <span className={styles.face}>
        <span className={styles.state}>{e.name === "FCT" ? "FCT ABUJA" : e.name.toUpperCase()}</span>
        <span className={styles.count}>{on && v != null ? fmt(v) : NG_PLATES.blank.toUpperCase()}</span>
        <span className={styles.slogan}>{e.slogan.toUpperCase()}</span>
      </span>
      {on && (
        <span className={styles.pm} aria-hidden="true"><span>{a}</span><span>{b}</span><span>{c}</span></span>
      )}
    </span>
  );
}

export default function Plates({ edition, entries }: { edition: NgEdition; entries: NgEntry[] }) {
  const is27 = edition === "2027";
  const [arrange, setArrange] = useState<Arrange>("zone");
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<string>(is27 ? "LA" : "LA");
  const on = (e: NgEntry) => (is27 ? ngLit(e) : true);
  const shown = entries.filter((e) => filter === "all" || (filter === "plated" ? on(e) : !on(e)));
  const plated = entries.filter(on).length;

  const groups: [string, NgEntry[]][] =
    arrange === "zone"
      ? ZONES.map((z) => [z, shown.filter((e) => e.zone === z)])
      : arrange === "size"
        ? [
            ...[4, 3, 2, 1, 0].map((b): [string, NgEntry[]] => [NG_PLATES.sizeGroups[b], shown.filter((e) => on(e) && ngBand("registered", is27 ? e.y27.registered : e.y23.registered) === b)]),
            [NG_PLATES.noFigure, shown.filter((e) => !on(e))],
          ]
        : [["A to Z", shown]];
  const sizeSort = (a: NgEntry, b: NgEntry) => ((is27 ? b.y27.registered : b.y23.registered) ?? 0) - ((is27 ? a.y27.registered : a.y23.registered) ?? 0);
  const e = entries.find((x) => x.code === sel)!;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>{NG_PLATES.title}</h1>
          <p className="dek">{is27 ? NG_PLATES.dek2027 : NG_PLATES.dek2023}</p>
        </div>
        <p className={styles.counter}><b className="num">{plated}</b>{NG_PLATES.counter(plated).replace(/^\d+ /, "")}</p>
      </div>
      <div className={styles.controls}>
        <div className="control">
          <span className="mono-label" id="arrange-label">{NG_PLATES.arrange}</span>
          <div className="seg" role="group" aria-labelledby="arrange-label">
            {(["zone", "size", "name"] as Arrange[]).map((k) => <button key={k} type="button" aria-pressed={arrange === k} onClick={() => setArrange(k)}>{NG_PLATES.arrangeBy[k]}</button>)}
          </div>
        </div>
        {is27 && (
          <div className="control">
            <span className="mono-label" id="filter-label">{NG_PLATES.show}</span>
            <div className="seg" role="group" aria-labelledby="filter-label">
              {(["all", "plated", "blank"] as Filter[]).map((k) => <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>{NG_PLATES.filters[k]}</button>)}
            </div>
          </div>
        )}
      </div>

      <div className={styles.layout}>
        <div className={styles.page}>
          {shown.length === 0 ? (
            <div className={styles.empty}><p>{NG_PLATES.empty}</p><button type="button" onClick={() => setFilter("all")}>{NG_PLATES.showAll}</button></div>
          ) : groups.filter(([, list]) => list.length).map(([title, list]) => (
            <section key={title} className={styles.strip} aria-label={title}>
              <h2 className={styles.stripHead}><span>{title}</span><span>{list.length}</span></h2>
              <div className={styles.grid}>
                {[...list].sort(arrange === "size" ? sizeSort : (a, b) => a.name.localeCompare(b.name)).map((x) => (
                  <button key={x.code} type="button" className={styles.cell} aria-pressed={sel === x.code} onClick={() => setSel(x.code)}
                    aria-label={`${x.name}: ${on(x) ? fmt(is27 ? x.y27.registered : x.y23.registered) : NG_STATUS.missing}`}>
                    <Plate e={x} is27={is27} />
                  </button>
                ))}
              </div>
            </section>
          ))}
          <p className={styles.credit}>{NG_PLATES.slogans}</p>
        </div>
        <Detail e={e} is27={is27} />
      </div>
    </div>
  );
}

function Detail({ e, is27 }: { e: NgEntry; is27: boolean }) {
  const lit = is27 ? ngLit(e) : true;
  const c = is27 ? e.y27 : e.y23;
  const share = is27 ? pct(e.y27.collected, e.y27.registered) : e.y23.collectedPct;
  return (
    <aside className={styles.detail} aria-live="polite">
      <Plate e={e} is27={is27} size="lg" />
      <div>
        <h2 className={styles.name}>{e.name}</h2>
        <p className={styles.from}>{e.zone} · {e.slogan}</p>
      </div>
      {!lit ? (
        <p className={styles.note}>{NG_READOUT.notInBody(e.name)}</p>
      ) : (
        <>
          <div>
            <p className={`${styles.fig} num`}>{fmt(c.registered)}</p>
            <p className="mono-label">{NG_METRIC.long.registered}{is27 ? ` · ${ngDateType(e.y27.dateType)} ${dateLong(e.y27.asOf)}` : " · January 2023"}</p>
          </div>
          <dl className={styles.rows}>
            {c.collected != null && <><dt>{NG_METRIC.short.collected}</dt><dd className="num">{fmt(c.collected)}{share != null ? ` · ${share.toFixed(1)}%` : ""}</dd></>}
            {c.uncollected != null && <><dt>{NG_METRIC.short.uncollected}</dt><dd className="num">{fmt(c.uncollected)}</dd></>}
            {is27 && <><dt>Status</dt><dd>{NG_STATUS[e.status]}</dd></>}
          </dl>
          {is27 && e.status === "announced" && <div className="tagbox announced"><AnnouncedChip /><p>{NG_READOUT.announcedNote}</p></div>}
          <TagBoxes tags={c.tags} />
        </>
      )}
      <Link className="link" href={ngStatePath(e.code)}>{NG_READOUT.open(e.name)}</Link>
    </aside>
  );
}
