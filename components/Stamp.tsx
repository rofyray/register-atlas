import Flag from "./Flag";
import styles from "./Stamp.module.css";
import { ALBUM } from "@/lib/copy";
import { compact, dateTypeLabel } from "@/lib/format";
import type { Edition, Entry } from "@/lib/types";

const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export function stampValue(e: Entry, edition: Edition): [string, boolean] {
  if (edition === "2024") return [compact(e.y24.total), false];
  if (e.y26.total != null) return [compact(e.y26.total), false];
  return [compact(e.y26.active), true];
}

export function hasStamp(e: Entry, edition: Edition) {
  return edition === "2024" ? e.y24.total != null : e.status === "ok" || e.status === "early";
}

/** Wavy cancellation lines across a stamp corner. */
function Cancel() {
  return (
    <svg className={styles.cancel} viewBox="0 0 44 30" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        {[6, 12, 18, 24].map((y) => <path key={y} d={`M0 ${y}q5.5-3 11 0t11 0t11 0t11 0`} />)}
      </g>
    </svg>
  );
}

export function Stamp({ e, edition, size = "sm" }: { e: Entry; edition: Edition; size?: "sm" | "lg" }) {
  if (!hasStamp(e, edition)) {
    return (
      <span className={`${styles.slot} ${size === "lg" ? styles.lg : ""} ${e.status === "na" ? styles.na : ""}`}>
        <Flag code={e.code} className={styles.ghost} />
        <span className={styles.code}>{e.code}</span>
        <span className={styles.slotLabel}>{e.status === "na" ? ALBUM.noRegister : ALBUM.awaiting}</span>
      </span>
    );
  }
  const [v, activeOnly] = stampValue(e, edition);
  return (
    <span className={`${styles.stamp} ${size === "lg" ? styles.lg : ""} ${edition === "2026" && e.status === "early" ? styles.early : ""}`}>
      <span className={styles.face}>
        <Flag code={e.code} className={styles.flag} large={size === "lg"} />
        <span className={styles.den}>{v}{activeOnly && <small> act.</small>}</span>
        <span className={styles.code}>{e.code}</span>
      </span>
      {size === "sm" && <Cancel />}
    </span>
  );
}

export function Postmark({ e, edition }: { e: Entry; edition: Edition }) {
  let ring: string, day: string, year: string, kind: string;
  if (edition === "2024") {
    ring = "U.S. ELECTION ASSISTANCE COMMISSION";
    day = "NOV 5";
    year = "2024";
    kind = "EAVS V2.0";
  } else {
    const [y, m, d] = (e.y26.asOf ?? "").split("-");
    ring = (e.y26.source ?? "").toUpperCase().replace("SECRETARY OF STATE", "SEC. OF STATE").replace("DEPARTMENT", "DEPT.").replace("STATE BOARD OF ELECTIONS", "STATE BD. OF ELECTIONS").slice(0, 40);
    day = d ? `${MON[+m - 1]} ${+d}` : MON[+m - 1];
    year = y;
    kind = dateTypeLabel(e.y26.dateType).toUpperCase();
  }
  const id = `pm-${e.code}-${edition}`;
  return (
    <svg className={`${styles.postmark} ${edition === "2026" && e.status === "early" ? styles.faded : ""}`} viewBox="0 0 120 120" role="img" aria-label={`Postmark: ${ring}, ${day} ${year}, ${kind}`}>
      <defs><path id={id} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" /></defs>
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <text className={styles.ring}><textPath href={`#${id}`} startOffset="1%">{ring}</textPath></text>
      <text x="60" y="56" textAnchor="middle" className={styles.day}>{day}</text>
      <text x="60" y="71" textAnchor="middle" className={styles.year}>{year}</text>
      <text x="60" y="83" textAnchor="middle" className={styles.kind}>{kind}</text>
    </svg>
  );
}
