import type { Metadata } from "next";
import NgBoard from "@/components/ng/NgBoard";
import { NG_BOARD } from "@/lib/copy-ng";
import { metaNg2023, metaNg2027, ngEntries, ngMap } from "@/lib/ng";

export const metadata: Metadata = { title: NG_BOARD.title2023 };

export default function NigeriaArchive() {
  return (
    <div className="wrap">
      <NgBoard
        edition="2023"
        entries={ngEntries}
        map={ngMap}
        national={{ registered: metaNg2023.national.registered }}
        finalRegisterDate={metaNg2027.finalRegisterDate}
        source2023={{ label: metaNg2023.sourceLabel, url: metaNg2023.sourceUrl }}
      />
    </div>
  );
}
