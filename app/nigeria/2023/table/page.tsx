import type { Metadata } from "next";
import NgTable from "@/components/ng/NgTable";
import { NG_TABLE } from "@/lib/copy-ng";
import { metaNg2023, ngEntries } from "@/lib/ng";

export const metadata: Metadata = { title: `${NG_TABLE.title}, 2023` };

export default function TablePage() {
  return <div className="wrap"><NgTable edition="2023" entries={ngEntries} source2023={metaNg2023.sourceLabel} /></div>;
}
