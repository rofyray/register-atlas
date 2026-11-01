export type Metric = "total" | "active" | "inactive";
export type Edition = "2026" | "2024";
export type Region = "Northeast" | "Midwest" | "South" | "West";
export type Counts = Record<Metric, number | null>;

export type Check = { published: number; sum: number | null; difference: number };

export type Aggregation = {
  unit: string;
  count: number;
  sum: Counts;
  check: Partial<Record<Metric, Check>>;
  file: string;
};

export type State2026 = Counts & {
  code: string;
  name: string;
  fips: string;
  region: Region;
  asOf: string | null;
  dateType?: string;
  sourceUrl: string | null;
  sourceName: string | null;
  sourceLabel: string | null;
  additionalSourceUrl?: string;
  note: string;
  evidence?: string;
  totalDerived?: boolean;
  followUp?: string;
  checkedAt: string;
  availability: "verified" | "not_verified" | "not_applicable";
  aggregation?: Aggregation;
};

export type Coverage = { reported: number; unavailable: number; notApplicable: number };

export type State2024 = Counts & {
  code: string;
  name: string;
  fips: string;
  region: Region;
  jurisdictions: number;
  coverage: Record<Metric, Coverage>;
  note: string;
};

export type Jurisdiction = Counts & { name: string };

export type Status = "ok" | "early" | "missing" | "na";

/** The slim per-state record handed to interactive views. */
export type Entry = {
  code: string;
  name: string;
  region: Region;
  status: Status;
  y26: Counts & {
    asOf: string | null;
    dateType: string | null;
    source: string | null;
    label: string | null;
    url: string | null;
    note: string;
    derived: boolean;
    agg: { unit: string; count: number; matches: boolean } | null;
  };
  y24: Counts & { jurisdictions: number; note: string };
};

export type Update = {
  date: string;
  kind: "edition" | "changed" | "added" | "checked" | "held";
  code?: string;
  metric?: Metric;
  from?: number | null;
  to?: number | null;
  text: string;
  source?: string;
};
