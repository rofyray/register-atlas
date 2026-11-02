import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../usa/updates/updates.module.css";
import { UPDATES } from "@/lib/copy";
import { NG_UPDATES } from "@/lib/copy-ng";
import { getNg2027, ngUpdateLog } from "@/lib/ng";
import { dateLong, fmt } from "@/lib/format";
import { ngStatePath } from "@/lib/ng-format";

export const metadata: Metadata = { title: NG_UPDATES.title };

const KIND: Record<string, string> = { edition: "Edition", changed: UPDATES.changed, added: UPDATES.added, checked: UPDATES.checked, held: UPDATES.held };

export default function UpdatesPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1>{NG_UPDATES.title}</h1>
        <p className="dek">{NG_UPDATES.dek}</p>
      </div>
      {ngUpdateLog.length === 0 ? <p>{UPDATES.empty}</p> : (
        <ol className={styles.log}>
          {ngUpdateLog.map((u, i) => {
            const s = u.code ? getNg2027(u.code) : null;
            return (
              <li key={i} className={styles.item} data-kind={u.kind}>
                <time dateTime={u.date} className="mono-label">{dateLong(u.date)}</time>
                <div>
                  <p className={styles.kind}>{KIND[u.kind]}{s && <> · <Link href={ngStatePath(s.code)}>{s.name}</Link></>}</p>
                  {(u.from != null || u.to != null) && (
                    <p className={`num ${styles.change}`}>Registered: {u.from == null ? "none" : fmt(u.from)} → {u.to == null ? "none" : fmt(u.to)}</p>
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
