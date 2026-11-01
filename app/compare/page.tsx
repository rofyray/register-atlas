import type { Metadata } from "next";
import { Suspense } from "react";
import Compare from "@/components/Compare";
import { COMPARE } from "@/lib/copy";
import { entries } from "@/lib/data";

export const metadata: Metadata = { title: COMPARE.title };

export default function ComparePage() {
  return (
    <div className="wrap">
      <Suspense>
        <Compare entries={entries} />
      </Suspense>
    </div>
  );
}
