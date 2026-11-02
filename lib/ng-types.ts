export type NgMetric = "registered" | "collected" | "uncollected";
export type NgEdition = "2027" | "2023";
export type Zone = "North Central" | "North East" | "North West" | "South East" | "South South" | "South West";
export type NgCounts = Record<NgMetric, number | null>;
export type NgStatus = "ok" | "announced" | "early" | "missing";

/** A figure that doesn't reconcile, shown as printed with an explanation. */
export type Tag = { kind: "sum" | "conflict"; metric?: NgMetric; difference?: number; values?: number[]; text: string };

export type Check = { published: number; sum: number; difference: number };

export type PuAggregation = {
  unit: string;
  count: number;
  lgas: number;
  wards: number;
  sum: Record<NgMetric, number>;
  check: Record<NgMetric, Check>;
  file: string;
};

export type State2027 = NgCounts & {
  code: string;
  name: string;
  zone: Zone;
  status: NgStatus;
  asOf: string | null;
  dateType: string | null;
  sourceName: string | null;
  sourceLabel: string | null;
  sourceUrl: string | null;
  additionalSourceUrl: string | null;
  note: string;
  evidence: string;
  tags: Tag[];
  aggregation: PuAggregation | null;
};

export type State2023 = NgCounts & { code: string; name: string; zone: Zone; collectedPct: number; tags: Tag[] };

export type Lga = NgCounts & { name: string; units: number };

/** The slim per-state record handed to interactive views. */
export type NgEntry = {
  code: string;
  name: string;
  zone: Zone;
  slogan: string;
  status: NgStatus;
  y27: NgCounts & {
    asOf: string | null;
    dateType: string | null;
    source: string | null;
    label: string | null;
    url: string | null;
    note: string;
    tags: Tag[];
    agg: { count: number; matches: boolean } | null;
  };
  y23: NgCounts & { collectedPct: number; tags: Tag[] };
};
