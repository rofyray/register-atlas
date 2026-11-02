import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import d2027 from "@/data/ng/2027.json";
import d2023 from "@/data/ng/2023.json";
import map from "@/data/ng/map.json";
import slogans from "@/data/ng/slogans.json";
import updates from "@/data/ng/updates.json";
import type { Update } from "./types";
import type { Lga, NgEntry, State2023, State2027 } from "./ng-types";

type Announced = { registered: number; asOf: string; dateType: string; sourceName: string; sourceLabel: string; sourceUrl: string; note: string };

export const metaNg2027 = d2027.meta as {
  edition: "2027";
  checkedAt: string;
  electionDate: string;
  governorshipDate: string;
  finalRegisterDate: string;
  national: Announced;
};
export const metaNg2023 = d2023.meta as {
  edition: "2023";
  electionDate: string;
  governorshipDate: string;
  registerDate: string;
  collectionAsOf: string;
  sourceName: string;
  sourceLabel: string;
  sourceUrl: string;
  originalUrl: string;
  national: { registered: number; collected: number; uncollected: number };
  check: Record<string, { published: number; sum: number; difference: number }>;
};

export const ngStates2027 = d2027.states as State2027[];
export const ngStates2023 = d2023.states as State2023[];
export const ngMap = map as unknown as { viewBox: string; paths: Record<string, string>; labels: Record<string, [number, number]> };
export const ngUpdateLog = (updates as Update[]).slice().sort((a, b) => b.date.localeCompare(a.date));

const by23 = new Map(ngStates2023.map((s) => [s.code, s]));
export const getNg2027 = (code: string) => ngStates2027.find((s) => s.code === code.toUpperCase());
export const getNg2023 = (code: string) => by23.get(code.toUpperCase());

export const ngEntries: NgEntry[] = ngStates2027
  .map((s) => {
    const o = by23.get(s.code)!;
    const agg = s.aggregation;
    return {
      code: s.code,
      name: s.name,
      zone: s.zone,
      slogan: (slogans as Record<string, string>)[s.code],
      status: s.status,
      y27: {
        registered: s.registered,
        collected: s.collected,
        uncollected: s.uncollected,
        asOf: s.asOf,
        dateType: s.dateType,
        source: s.sourceName,
        label: s.sourceLabel,
        url: s.sourceUrl,
        note: s.note,
        tags: s.tags,
        agg: agg ? { count: agg.count, matches: agg.check.registered.difference === 0 } : null,
      },
      y23: { registered: o.registered, collected: o.collected, uncollected: o.uncollected, collectedPct: o.collectedPct, tags: o.tags },
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export async function lgas(code: string): Promise<Lga[] | null> {
  try {
    return JSON.parse(await readFile(path.join(process.cwd(), "data", "ng", "lgas", "2027", `${code.toUpperCase()}.json`), "utf8"));
  } catch {
    return null;
  }
}

export const ngLastChecked = () => metaNg2027.checkedAt;
