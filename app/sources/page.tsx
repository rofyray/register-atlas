import type { Metadata } from "next";
import Link from "next/link";
import flags from "@/data/flags.json";
import { SOURCES, STATUS } from "@/lib/copy";
import { entries, meta2024, states2026 } from "@/lib/data";
import { METRICS, dateLong, dateTypeLabel, statePath, statusOf } from "@/lib/format";

export const metadata: Metadata = { title: SOURCES.title };

const PORTALS = [
  ["California registration statistics", "https://www.sos.ca.gov/elections/voter-registration/voter-registration-statistics"],
  ["North Carolina registration data", "https://www.ncsbe.gov/results-data/voter-registration-data"],
  ["Arizona registration counts", "https://azsos.gov/elections/election-information/voter-registration-counts"],
  ["Texas historical registration figures", "https://www.sos.state.tx.us/elections/historical/vrfig.shtml"],
  ["Florida registration reports", "https://dos.fl.gov/elections/data-statistics/voter-registration-statistics/voter-registration-reports/"],
  ["Kentucky registration statistics", "https://elect.ky.gov/Resources/Pages/Registration-Statistics.aspx"],
  ["Wyoming registration statistics", "https://sos.wyo.gov/Elections/VRStats.aspx"],
  ["Louisiana statewide statistics", "https://www.sos.la.gov/elections-voting/statewide-registration-statistics"],
];

export default function SourcesPage() {
  const confirmed = states2026.filter((s) => s.availability === "verified").sort((a, b) => a.name.localeCompare(b.name));
  const missing = states2026.filter((s) => s.availability !== "verified").sort((a, b) => a.name.localeCompare(b.name));
  const f = flags as Record<string, { page: string; license: string }>;
  return (
    <div className="wrap">
      <div className="page-head"><div><h1>{SOURCES.title}</h1><p className="dek">{SOURCES.dek}</p></div></div>

      <section style={{ marginTop: 28 }}>
        <h2>{SOURCES.h2026}</h2>
        <div className="scroll-x">
          <table className="data" style={{ minWidth: 900 }}>
            <thead><tr>{Object.values(SOURCES.cols).map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {confirmed.map((s) => (
                <tr key={s.code}>
                  <th scope="row"><Link href={statePath(s.code)}>{s.name}</Link></th>
                  <td>{s.sourceName}</td>
                  <td>{s.sourceUrl ? <a className="link ext" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">{s.sourceLabel}</a> : s.sourceLabel}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{dateLong(s.asOf)}<br /><span className="blank">{dateTypeLabel(s.dateType)}</span></td>
                  <td>{METRICS.filter((m) => s[m] != null).join(", ")}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{dateLong(s.checkedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="prose" style={{ marginTop: 40 }}>
        <h2>{SOURCES.h2026Missing}</h2>
        <p className="dek">{SOURCES.missingDek}</p>
        <ul>
          {missing.map((s) => (
            <li key={s.code}>
              <Link href={statePath(s.code)}>{s.name}</Link>: <span className="blank">{STATUS[statusOf(s)]}.</span>{" "}
              {s.sourceUrl ? <a className="link ext" href={s.sourceUrl} target="_blank" rel="noopener noreferrer">{s.sourceName}</a> : null}
            </li>
          ))}
        </ul>
        <h3 style={{ marginTop: 24 }}>Other official portals</h3>
        <ul>{PORTALS.map(([l, u]) => <li key={u}><a className="link ext" href={u} target="_blank" rel="noopener noreferrer">{l}</a></li>)}</ul>
      </section>

      <section className="prose" style={{ marginTop: 40 }}>
        <h2>{SOURCES.h2024}</h2>
        <p>{SOURCES.dek2024}</p>
        <ul>
          <li><a className="link ext" href={meta2024.sourceUrl} target="_blank" rel="noopener noreferrer">2024 EAVS version 2.0, CSV</a></li>
          <li><a className="link ext" href="https://www.eac.gov/sites/default/files/2025-06/2024_EAVS_Codebook.xlsx" target="_blank" rel="noopener noreferrer">2024 EAVS codebook</a></li>
          <li><a className="link ext" href="https://www.eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf" target="_blank" rel="noopener noreferrer">2024 EAVS comprehensive report</a></li>
          <li><a className="link ext" href="https://www.eac.gov/sites/default/files/2026-02/Errata_Note_2024_EAVS_v2.pdf" target="_blank" rel="noopener noreferrer">February 2026 errata</a></li>
        </ul>
        <h2 style={{ marginTop: 36 }}>{SOURCES.hContext}</h2>
        <p>{SOURCES.census}</p>
        <h2 style={{ marginTop: 36 }}>{SOURCES.hVisual}</h2>
        <p>{SOURCES.map} <a className="link ext" href="https://github.com/topojson/us-atlas" target="_blank" rel="noopener noreferrer">us-atlas</a></p>
        <p>{SOURCES.flags}</p>
      </section>
      <div className="scroll-x" style={{ maxWidth: 760 }}>
        <table className="data">
          <thead><tr><th scope="col">State</th><th scope="col">Flag file</th><th scope="col">License</th></tr></thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.code}>
                <th scope="row">{e.name}</th>
                <td>{f[e.code] ? <a className="link ext" href={f[e.code].page} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> : ""}</td>
                <td>{f[e.code]?.license}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
