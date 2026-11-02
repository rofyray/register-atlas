// Per-country navigation: each country is its own app under its own path, with a current
// edition at the root and an archive edition under /<archive>.
import { CLOCK, NAV } from "./copy";
import { NG_CLOCK, NG_NAV } from "./copy-ng";

export type CountryKey = "usa" | "nigeria";

type View = { href: string; label: string; perEdition: boolean };

export type Country = {
  key: CountryKey;
  name: string;
  short: string;
  base: string;
  flag: string;
  current: string;
  archive: string;
  editions: Record<string, string>;
  views: View[];
  pages: View[];
  clock: { before: (days: number) => string; today: string; after: string; archive: string };
};

export const COUNTRIES: Record<CountryKey, Country> = {
  usa: {
    key: "usa",
    name: "United States",
    short: "USA",
    base: "/usa",
    flag: "/flags/country/US.svg",
    current: "2026",
    archive: "2024",
    editions: NAV.editions,
    views: [
      { href: "", label: NAV.board, perEdition: true },
      { href: "/album", label: NAV.album, perEdition: true },
      { href: "/table", label: NAV.table, perEdition: true },
      { href: "/compare", label: NAV.compare, perEdition: false },
    ],
    pages: [
      { href: "/sources", label: NAV.sources, perEdition: false },
      { href: "/method", label: NAV.method, perEdition: false },
      { href: "/updates", label: NAV.updates, perEdition: false },
    ],
    clock: CLOCK,
  },
  nigeria: {
    key: "nigeria",
    name: "Nigeria",
    short: "Nigeria",
    base: "/nigeria",
    flag: "/flags/country/NG.svg",
    current: "2027",
    archive: "2023",
    editions: NG_NAV.editions,
    views: [
      { href: "", label: NAV.board, perEdition: true },
      { href: "/plates", label: NG_NAV.plates, perEdition: true },
      { href: "/table", label: NAV.table, perEdition: true },
      { href: "/compare", label: NAV.compare, perEdition: false },
    ],
    pages: [
      { href: "/sources", label: NAV.sources, perEdition: false },
      { href: "/method", label: NAV.method, perEdition: false },
      { href: "/updates", label: NAV.updates, perEdition: false },
    ],
    clock: NG_CLOCK,
  },
};
