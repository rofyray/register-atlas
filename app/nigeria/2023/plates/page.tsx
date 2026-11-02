import type { Metadata } from "next";
import Plates from "@/components/ng/Plates";
import { NG_PLATES } from "@/lib/copy-ng";
import { ngEntries } from "@/lib/ng";

export const metadata: Metadata = { title: `${NG_PLATES.title}, 2023` };

export default function PlatesPage() {
  return <div className="wrap"><Plates edition="2023" entries={ngEntries} /></div>;
}
