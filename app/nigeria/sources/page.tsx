import type { Metadata } from "next";
import Link from "next/link";
import { AnnouncedChip } from "@/components/ng/Tags";
import { NG_SOURCES, NG_STATUS } from "@/lib/copy-ng";
import { dateLong, fmt } from "@/lib/format";
import { metaNg2023, metaNg2027, ngStates2027 } from "@/lib/ng";
import { ngDateType, ngStatePath } from "@/lib/ng-format";

export const metadata: Metadata = { title: NG_SOURCES.title };

const ext = (href: string, label: string) => <a className="link ext" href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

export default function NgSourcesPage() {
  const lit = ngStates2027.filter((s) => s.status !== "missing").sort((a, b) => a.name.localeCompare(b.name));
  const missing = ngStates2027.filter((s) => s.status === "missing");
  return (
    <div className="wrap">
      <div className="page-head"><div><h1>{NG_SOURCES.title}</h1><p className="dek">{NG_SOURCES.dek}</p></div></div>

      <section style={{ marginTop: 28 }}>
        <h2>{NG_SOURCES.h2027}</h2>
        <div className="scroll-x">
          <table className="data" style={{ minWidth: 860 }}>
            <thead><tr>{Object.values(NG_SOURCES.cols).map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
            <tbody>
              {lit.map((s) => (
                <tr key={s.code}>
                  <th scope="row"><Link href={ngStatePath(s.code)}>{s.name}</Link></th>
                  <td>{s.status === "announced" ? <AnnouncedChip /> : <span className={`chip ${s.status}`}>{NG_STATUS[s.status]}</span>}</td>
                  <td>{s.sourceUrl ? ext(s.sourceUrl, s.sourceLabel ?? "") : s.sourceLabel}</td>
                  <td style={{ whiteSpace: "nowrap" }}>{dateLong(s.asOf)}<br /><span className="blank">{ngDateType(s.dateType)}</span></td>
                  <td className="n">{fmt(s.registered)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="blank" style={{ marginTop: 10 }}>No 2027 figure yet: {missing.map((s) => s.name).join(", ")}.</p>
      </section>

      <div className="prose">
        <section>
          <h2>{NG_SOURCES.hAnnounced}</h2>
          <p>{NG_SOURCES.announcedDek}</p>
          <ul>
            <li>{ext("https://www.legit.ng/politics/1734637-full-list-emerges-inec-releases-states-highest-voters/", "Legit.ng, October 6, 2026: all 15 states and the national total")}</li>
            <li>{ext("https://www.kemifilani.ng/politics/2027-inec-reveals-states-with-highest-registered-voters", "Kemi Filani News: the ten largest states")}</li>
            <li>{ext("https://www.naijanews.com/2026/10/06/2027-inec-unveils-top-10-states-with-voters-strongholds/", "Naija News: different figures for four states, not used")}</li>
          </ul>
          <p>National total announced: <span className="num">{fmt(metaNg2027.national.registered)}</span>.</p>
        </section>

        <section>
          <h2>{NG_SOURCES.hPu}</h2>
          <p>{NG_SOURCES.puDek}</p>
          <ul>
            <li>{ext("https://inecnigeria.org/documents/PU-Level-PVC-Collection-for-2026-Osun-State-Government-Election.pdf", "Osun 2026 governorship election, polling unit figures (PDF)")}</li>
            <li>{ext("https://inecnigeria.org/statistics/pvc", "INEC PVC statistics page")}</li>
          </ul>
        </section>

        <section>
          <h2>{NG_SOURCES.h2023}</h2>
          <p>{NG_SOURCES.dek2023}</p>
          <ul>
            <li>{ext(metaNg2023.sourceUrl, `${metaNg2023.sourceLabel} (archived copy)`)}</li>
            <li><span className="blank">Original address: {metaNg2023.originalUrl}</span></li>
          </ul>
        </section>

        <section>
          <h2>{NG_SOURCES.hDates}</h2>
          <p>
            Presidential and National Assembly elections on {dateLong(metaNg2027.electionDate)}; governorship and State Assembly elections on {dateLong(metaNg2027.governorshipDate)}; final register on {dateLong(metaNg2027.finalRegisterDate)}. {ext("https://inecnigeria.org/elections/calendar", "INEC election calendar")}
          </p>
        </section>

        <section>
          <h2>{NG_SOURCES.hContext}</h2>
          {NG_SOURCES.context.map((p) => <p key={p}>{p}</p>)}
        </section>

        <section>
          <h2>{NG_SOURCES.hVisual}</h2>
          <p>{NG_SOURCES.map} {ext("https://www.geoboundaries.org/countryDownloads.html", "geoBoundaries")}</p>
          <p>{NG_SOURCES.slogans} {ext("https://en.wikipedia.org/wiki/List_of_Nigerian_state_nicknames", "Wikipedia")}</p>
          <p>{NG_SOURCES.flag} {ext("https://commons.wikimedia.org/wiki/File:Flag_of_Nigeria.svg", "Wikimedia Commons")}</p>
        </section>
      </div>
    </div>
  );
}
