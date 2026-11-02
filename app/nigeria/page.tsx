import NgBoard from "@/components/ng/NgBoard";
import { metaNg2027, ngEntries, ngMap } from "@/lib/ng";

export default function NigeriaHome() {
  const n = metaNg2027.national;
  return (
    <div className="wrap">
      <NgBoard
        edition="2027"
        entries={ngEntries}
        map={ngMap}
        national={{ registered: n.registered, url: n.sourceUrl, asOf: n.asOf }}
        finalRegisterDate={metaNg2027.finalRegisterDate}
      />
    </div>
  );
}
