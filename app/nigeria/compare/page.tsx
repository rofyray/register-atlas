import type { Metadata } from "next";
import { Suspense } from "react";
import NgCompare from "@/components/ng/NgCompare";
import { NG_COMPARE } from "@/lib/copy-ng";
import { ngEntries } from "@/lib/ng";

export const metadata: Metadata = { title: NG_COMPARE.title };

export default function ComparePage() {
  return (
    <div className="wrap">
      <Suspense>
        <NgCompare entries={ngEntries} />
      </Suspense>
    </div>
  );
}
