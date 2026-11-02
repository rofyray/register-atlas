import Board from "@/components/Board";
import { entries, lastChecked, mapPaths } from "@/lib/data";

export default function Home() {
  return (
    <div className="wrap">
      <Board edition="2026" entries={entries} paths={mapPaths} checkedAt={lastChecked()} />
    </div>
  );
}
