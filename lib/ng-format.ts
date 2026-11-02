import { NG_DATE_TYPE } from "./copy-ng";
import type { NgEntry, NgMetric } from "./ng-types";

export const NG_METRICS: NgMetric[] = ["registered", "collected", "uncollected"];
export const ZONES = ["North Central", "North East", "North West", "South East", "South South", "South West"] as const;

const BANDS: Record<NgMetric, number[]> = {
  registered: [1.5e6, 2.5e6, 3.5e6, 5e6],
  collected: [1.5e6, 2.5e6, 3.5e6, 5e6],
  uncollected: [5e4, 1e5, 2e5, 4e5],
};

/** 0 to 4 for the five size bands, -1 when there is no count. */
export const ngBand = (metric: NgMetric, n: number | null | undefined) => (n == null ? -1 : BANDS[metric].filter((b) => n >= b).length);

export const ngStatePath = (code: string) => `/nigeria/state/${code.toLowerCase()}`;
export const ngDateType = (t: string | null | undefined) => (t ? NG_DATE_TYPE[t] ?? t : "");
export const ngLit = (e: NgEntry) => e.status !== "missing";
export const pct = (part: number | null, whole: number | null) => (part == null || !whole ? null : (part / whole) * 100);
