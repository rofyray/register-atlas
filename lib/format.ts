import type { Counts, Entry, Metric, Status } from "./types";
import { DATE_TYPE } from "./copy";

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const METRICS: Metric[] = ["total", "active", "inactive"];
export const BANDS = [1e6, 3e6, 6e6, 1e7];
export const REGIONS = ["Northeast", "Midwest", "South", "West"] as const;

export const fmt = (n: number | null | undefined) => (n == null ? "" : n.toLocaleString("en-US"));

export function compact(n: number | null | undefined) {
  if (n == null) return "";
  if (n >= 1e7) return (n / 1e6).toFixed(1) + "M";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
  return Math.round(n / 1e3) + "K";
}

/** 0 to 4 for the five size bands, -1 when there is no count. */
export const band = (n: number | null | undefined) => (n == null ? -1 : BANDS.filter((b) => n >= b).length);

function parts(d: string) {
  const [y, m, dd] = d.split("-").map(Number);
  return { y, m, dd };
}

export function dateLong(d: string | null | undefined) {
  if (!d) return "";
  const { y, m, dd } = parts(d);
  return dd ? `${MONTH[m - 1]} ${dd}, ${y}` : `${MONTH[m - 1]} ${y}`;
}

export function dateShort(d: string | null | undefined) {
  if (!d) return "";
  const { m, dd } = parts(d);
  return dd ? `${MON[m - 1]} ${dd}` : MON[m - 1];
}

/** A month-only date counts as the last day of that month. */
export function dayOf(d: string) {
  const { y, m, dd } = parts(d);
  return new Date(Date.UTC(y, m - 1, dd || new Date(Date.UTC(y, m, 0)).getUTCDate(), 12));
}

export const daysBetween = (a: string, b: string) => Math.round((dayOf(b).getTime() - dayOf(a).getTime()) / 864e5);

export const dateTypeLabel = (t: string | null | undefined) => (t ? DATE_TYPE[t] ?? t : "");

export function normalizeDateType(t: string | null | undefined, asOf: string | null) {
  if (t) return t[0].toUpperCase() + t.slice(1);
  return asOf ? "Snapshot" : null;
}

export function statusOf(s: { availability: string; asOf: string | null; sourceLabel: string | null }): Status {
  if (s.availability === "not_applicable") return "na";
  if (s.availability !== "verified") return "missing";
  if ((s.asOf && s.asOf < "2026-09") || /primary/i.test(s.sourceLabel ?? "")) return "early";
  return "ok";
}

export const lit = (e: Entry) => e.status === "ok" || e.status === "early";

/** The count a view should show for a state, and which metric it is. */
export function bestCount(c: Counts, metric: Metric): [Metric, number | null] {
  if (c[metric] != null) return [metric, c[metric]];
  return [metric, null];
}

export function headline(c: Counts): [Metric, number | null] {
  if (c.total != null) return ["total", c.total];
  if (c.active != null) return ["active", c.active];
  return ["total", null];
}

export const flagThumb = (code: string) => `/flags/thumb/${code}.webp`;
export const flagFull = (code: string) => `/flags/large/${code}.webp`;
export const statePath = (code: string) => `/usa/state/${code.toLowerCase()}`;

export function csvEscape(v: unknown) {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
