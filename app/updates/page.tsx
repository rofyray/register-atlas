import type { Metadata } from "next";
import Link from "next/link";
import styles from "./updates.module.css";
import { METRIC, UPDATES } from "@/lib/copy";
import { get2026, updateLog } from "@/lib/data";
import { dateLong, fmt, statePath } from "@/lib/format";

export const metadata: Metadata = { title: UPDATES.title };

const KIND: Record<string, string> = { edition: "Edition", changed: UPDATES.changed, added: UPDATES.added, checked: UPDATES.checked, held: UPDATES.held };

export default function UpdatesPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1>{UPDATES.title}</h1>
        <p className="dek">{UPDATES.dek}</p>
      </div>
      {updateLog.length === 0 ? <p>{UPDATES.empty}</p> : (
        <ol className={styles.log}>
          {updateLog.map((u, i) => {
            const s = u.code ? get2026(u.code) : null;
            return (
              <li key={i} className={styles.item} data-kind={u.kind}>
                <time dateTime={u.date} className="mono-label">{dateLong(u.date)}</time>
                <div>
                  <p className={styles.kind}>{KIND[u.kind]}{s && <> · <Link href={statePath(s.code)}>{s.name}</Link></>}</p>
                  {u.metric && (u.from != null || u.to != null) && (
                    <p className={`num ${styles.change}`}>{METRIC[u.metric]}: {u.from == null ? "none" : fmt(u.from)} → {u.to == null ? "none" : fmt(u.to)}</p>
                  )}
                  <p className={styles.text}>{u.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
