import type { Metadata } from "next";
import { NG_METHOD } from "@/lib/copy-ng";

export const metadata: Metadata = { title: NG_METHOD.title };

export default function MethodPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1>{NG_METHOD.title}</h1>
        <p className="dek">{NG_METHOD.dek}</p>
        <nav className="toc" aria-label="On this page">
          {NG_METHOD.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
        </nav>
        {NG_METHOD.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
