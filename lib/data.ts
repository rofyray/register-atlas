import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import d2026 from "@/data/2026.json";
import d2024 from "@/data/2024.json";
import paths from "@/data/map.json";
import updates from "@/data/updates.json";
import type { Edition, Entry, Jurisdiction, State2024, State2026, Update } from "./types";
import { normalizeDateType, statusOf } from "./format";

export const meta2026 = d2026.meta as { edition: "2026"; electionDate: string; checkedAt: string; version: string };
export const meta2024 = d2024.meta as {
  edition: "2024";
  electionDate: string;
  source: string;
  version: string;
  releaseDate: string;
  jurisdictions: number;
  national: { total: number; active: number; inactive: number };
  sourceUrl: string;
};

export const states2026 = (d2026.states as State2026[]).map((s) => ({ ...s, dateType: normalizeDateType(s.dateType, s.asOf) ?? undefined }));
export const states2024 = d2024.states as State2024[];
export const mapPaths = paths as Record<string, string>;
export const updateLog = (updates as Update[]).slice().sort((a, b) => b.date.localeCompare(a.date));

const by24 = new Map(states2024.map((s) => [s.code, s]));
export const get2026 = (code: string) => states2026.find((s) => s.code === code.toUpperCase());
export const get2024 = (code: string) => by24.get(code.toUpperCase());

export const entries: Entry[] = states2026
  .map((s) => {
    const o = by24.get(s.code)!;
    const agg = s.aggregation;
    return {
      code: s.code,
      name: s.name,
      region: s.region,
      status: statusOf(s),
      y26: {
        total: s.total,
        active: s.active,
        inactive: s.inactive,
        asOf: s.asOf,
        dateType: s.dateType ?? null,
        source: s.sourceName,
        label: s.sourceLabel,
        url: s.sourceUrl,
        note: s.note,
        derived: !!s.totalDerived,
        agg: agg ? { unit: agg.unit, count: agg.count, matches: Object.values(agg.check).every((c) => c && c.difference === 0) } : null,
      },
      y24: { total: o.total, active: o.active, inactive: o.inactive, jurisdictions: o.jurisdictions, note: o.note },
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export async function jurisdictions(edition: Edition, code: string): Promise<Jurisdiction[] | null> {
  try {
    const file = path.join(process.cwd(), "data", "jurisdictions", edition, `${code.toUpperCase()}.json`);
    return JSON.parse(await readFile(file, "utf8"));
  } catch {
    return null;
  }
}

export function lastChecked() {
  return states2026.reduce((m, s) => (s.checkedAt > m ? s.checkedAt : m), meta2026.checkedAt);
}
