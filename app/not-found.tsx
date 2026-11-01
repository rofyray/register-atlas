import Link from "next/link";
import { ERRORS } from "@/lib/copy";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="prose" style={{ paddingBlock: "40px" }}>
        <h1>{ERRORS.notFoundTitle}</h1>
        <p className="dek">{ERRORS.notFound}</p>
        <p><Link className="link" href="/">{ERRORS.home}</Link></p>
      </div>
    </div>
  );
}
