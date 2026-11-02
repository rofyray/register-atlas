import { NG_METRIC, NG_TAGS } from "@/lib/copy-ng";
import type { Tag } from "@/lib/ng-types";

const Diamond = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1 11 6 6 11 1 6Z" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);
const Rings = () => (
  <svg viewBox="0 0 14 12" aria-hidden="true"><circle cx="4.5" cy="6" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="9.5" cy="6" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

/** The small label: "Doesn't add up · 1,500 short" or "Sources disagree". */
export function TagChip({ tag, withMetric = false }: { tag: Tag; withMetric?: boolean }) {
  const metric = withMetric && tag.metric ? ` · ${NG_METRIC.short[tag.metric]}` : "";
  return tag.kind === "sum" ? (
    <span className="tag sum"><Diamond />{NG_TAGS.sum}{tag.difference ? ` · ${NG_TAGS.short(tag.difference)}` : ""}{metric}</span>
  ) : (
    <span className="tag conflict"><Rings />{NG_TAGS.conflict}{metric}</span>
  );
}

export function AnnouncedChip() {
  return <span className="tag announced">{NG_TAGS.announced}</span>;
}

/** The label with its explanation, for readouts and state pages. */
export function TagBoxes({ tags }: { tags: Tag[] }) {
  if (!tags.length) return null;
  return (
    <div className="tags">
      {tags.map((t, i) => (
        <div key={i} className={`tagbox ${t.kind}`}>
          <TagChip tag={t} withMetric={tags.length > 1} />
          <p>{t.text}</p>
        </div>
      ))}
    </div>
  );
}
