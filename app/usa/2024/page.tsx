import type { Metadata } from "next";
import Board from "@/components/Board";
import { BOARD } from "@/lib/copy";
import { entries, lastChecked, mapPaths, meta2024 } from "@/lib/data";

export const metadata: Metadata = { title: BOARD.title2024 };

export default function Archive() {
  return (
    <div className="wrap">
      <Board
        edition="2024"
        entries={entries}
        paths={mapPaths}
        checkedAt={lastChecked()}
        national={{ total: meta2024.national.total, jurisdictions: meta2024.jurisdictions }}
      />
    </div>
  );
}
