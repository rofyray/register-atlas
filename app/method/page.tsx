import type { Metadata } from "next";
import { METHOD } from "@/lib/copy";

export const metadata: Metadata = { title: METHOD.title };

export default function MethodPage() {
  return (
    <div className="wrap">
      <div className="prose">
        <h1>{METHOD.title}</h1>
        <p className="dek">{METHOD.dek}</p>
        <nav className="toc" aria-label="On this page">
          {METHOD.sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.h}</a>)}
        </nav>
        {METHOD.sections.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
            <h2 id={`${s.id}-h`}>{s.h}</h2>
            {s.p.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
