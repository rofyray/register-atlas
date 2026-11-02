import type { Metadata } from "next";
import TableView from "@/components/TableView";
import { TABLE } from "@/lib/copy";
import { entries, lastChecked, meta2026 } from "@/lib/data";

export const metadata: Metadata = { title: `${TABLE.title}` };

export default function TablePage() {
  return (
    <div className="wrap">
      <TableView edition="2026" entries={entries} electionDate={meta2026.electionDate} checkedAt={lastChecked()} />
    </div>
  );
}
