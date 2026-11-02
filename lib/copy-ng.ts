// Nigeria wording, kept apart from the US copy so each country can be reviewed on its own.
// Same house rules: plain sentences, no em dashes, numbers over adjectives, blank means unknown.

export const NG_NAV = {
  plates: "Plates",
  editions: { "2027": "2027 general", "2023": "2023 archive" } as Record<string, string>,
};

export const NG_CLOCK = {
  before: (days: number) => `Presidential election Saturday, January 16 · ${days === 1 ? "tomorrow" : `in ${days} days`}`,
  today: "Presidential election · polls open today",
  after: "Presidential election held January 16 · governorship February 6",
  archive: "Presidential election held February 25, 2023",
};

export const NG_SITE = {
  title: "Nigeria",
  description:
    "INEC's register of voters for every Nigerian state and the FCT, with collected and uncollected voter cards, the date and source of every number, and tags where INEC's own figures don't agree.",
  footer: [
    "Figures come from the Independent National Electoral Commission (INEC). Announced figures are tagged until INEC publishes the table behind them.",
    "Register Atlas works from published counts. It does not collect or display individual voter records.",
    "Nonpartisan. Colors show size, never party.",
  ],
};

export const NG_METRIC = {
  label: "Count",
  registered: "Registered",
  collected: "Cards collected",
  uncollected: "Uncollected",
  short: { registered: "Registered", collected: "Collected", uncollected: "Uncollected" },
  long: { registered: "registered voters", collected: "collected voter cards", uncollected: "uncollected voter cards" },
  none: (m: string) => `No ${m} figure for this state.`,
  pvc: "A Permanent Voter Card (PVC) is needed to vote. INEC counts how many registered voters have collected theirs.",
};

export const NG_STATUS = {
  ok: "Confirmed",
  announced: "Announced",
  early: "Earlier report",
  missing: "Not yet confirmed",
};

export const NG_DATE_TYPE: Record<string, string> = {
  Announcement: "Announced",
  "Election register": "Register for the election of",
  Release: "Released",
  Snapshot: "Count as of",
};

export const NG_BOARD = {
  title2027: "2027 general election",
  dek2027:
    "A state lights up once INEC gives a figure for it. Announced figures, read out but not yet published as a table, are marked. INEC certifies the final register on December 15, 2026.",
  title2023: "2023 general election",
  dek2023:
    "INEC's register for the February 2023 polls, with the voter cards collected before election day. Every state comes from one INEC table, so the whole board is lit.",
  national2027: (n: string) => `${n} voters on the preliminary register, as announced by INEC.`,
  national2027Note:
    "This is INEC's own national figure, not our sum. INEC has not published the state table behind it, and 21 states have no figure here yet.",
  national2023: (n: string) => `${n} registered voters in 36 states and the FCT. Our sum of INEC's 37 rows matches INEC's total.`,
  national2023Note: "These are registration records, not unique people.",
  ticker2027: "Largest announced",
  ticker2023: "Largest rolls",
  finalRegister: (days: number) =>
    days > 0 ? `Final register due December 15, 2026 · in ${days} day${days === 1 ? "" : "s"}` : "Final register due December 15, 2026",
  lit: (n: number) => (n === 1 ? "state lit" : "states lit"),
  legendNone: "No figure yet",
  legendAnnounced: "Announced",
  legendEarly: "Earlier report",
  legendNoMeasure: "No figure for this count",
  mapLabel: "Map of Nigeria. Choose a state to see its count.",
  bands: {
    people: ["Under 1.5M", "1.5–2.5M", "2.5–3.5M", "3.5–5M", "5M and over"],
    uncollected: ["Under 50K", "50–100K", "100–200K", "200–400K", "400K and over"],
  },
};

export const NG_READOUT = {
  notIn: "Not yet confirmed",
  notInBody: (name: string) =>
    `INEC has not given a 2027 figure for ${name}. The 2023 figure is never used in its place.`,
  announcedNote: "Read out by INEC's chairman. INEC has not published the table yet, so this figure is tagged until it does.",
  earlyNote: "This is INEC's register for an earlier election in 2026, published before the final register for 2027.",
  open: (name: string) => `Open ${name}`,
  official: "Source",
  added: "Added up",
  source: "Source",
  zone: "Zone",
};

export const NG_TAGS = {
  sum: "Doesn't add up",
  conflict: "Sources disagree",
  announced: "Announced",
  short: (gap: number) => `${Math.abs(gap).toLocaleString("en-US")} ${gap > 0 ? "over" : "short"}`,
  legend: "Tagged figures are shown exactly as INEC printed them. The tag says what doesn't match.",
};

export const NG_AGG = {
  heading: "How this count is added up",
  sumOf: (n: number) => `Sum of ${n.toLocaleString("en-US")} polling units`,
  intro: (n: number, wards: number, lgas: number) =>
    `We added up the ${n.toLocaleString("en-US")} polling units in INEC's file (${wards.toLocaleString("en-US")} wards in ${lgas} local government areas) and checked the result against the total INEC prints at the end.`,
  match: "Registered voters match INEC's total",
  statewide: "Statewide figure as announced or published. No polling unit file yet.",
  table2023: "One row of INEC's state table. INEC has not published polling unit figures for the 2023 general election that we could find.",
  columns: { name: "Local government area", units: "Polling units", registered: "Registered", collected: "Collected", uncollected: "Uncollected", share: "Share of state" },
  sumRow: "Our sum",
  publishedRow: "INEC's printed total",
  showAll: (n: number) => `Show all ${n}`,
  showFewer: "Show fewer",
};

export const NG_PLATES = {
  title: "Plates",
  dek2027:
    "Every state on its own number plate, with its slogan. The postmark is the date INEC gave the figure. Blank plates are states with no figure yet.",
  dek2023: "Every 2023 plate carries the same postmark: INEC's register of January 2023, with voter cards collected by February 23.",
  counter: (n: number) => `${n} of 37 plates`,
  arrange: "Arrange by",
  arrangeBy: { zone: "Zone", size: "Size", name: "Name" },
  show: "Show",
  filters: { all: "All", plated: "With a figure", blank: "Blank plates" },
  blank: "Awaiting INEC",
  announced: "Announced",
  empty: "No plates match this filter.",
  showAll: "Show all plates",
  sizeGroups: ["Under 1.5 million", "1.5 to 2.5 million", "2.5 to 3.5 million", "3.5 to 5 million", "5 million and over"],
  noFigure: "No figure yet",
  slogans: "State slogans as listed in Wikipedia's List of Nigerian state nicknames.",
};

export const NG_TABLE = {
  title: "Table",
  dek: "All 36 states and the FCT with their sources. A blank cell means no figure. It never means zero.",
  search: "Find a state",
  searchHint: "Name or abbreviation",
  zone: "Zone",
  allZones: "All zones",
  download: "Download CSV",
  downloaded: (n: number) => `CSV saved with ${n} row${n === 1 ? "" : "s"}.`,
  empty: (q: string) => `No state matches "${q}".`,
  clear: "Clear search",
  swipe: "Swipe for more columns",
  rows: (n: number) => `${n} of 37 shown`,
  cols: {
    state: "State",
    registered: "Registered",
    collected: "Collected",
    pct: "Collected %",
    uncollected: "Uncollected",
    added: "Added up",
    date: "Date",
    status: "Status",
    source: "Source",
    tags: "Tags",
  },
};

export const NG_COMPARE = {
  title: "Compare",
  dek: "Pick up to four states. Their 2023 figures sit beside 2027 for context. We don't calculate change between the two, because one is announced and the other is a published table.",
  add: "Add a state",
  addPlaceholder: "Choose a state",
  remove: (n: string) => `Remove ${n}`,
  limit: "Four states is the limit. Remove one to add another.",
  empty: "Choose two to four states to compare.",
  section2027: "2027",
  section2023: "2023 archive",
  rows: { status: "Status", registered: "Registered", collected: "Cards collected", uncollected: "Uncollected", added: "Added up", date: "Date", source: "Source", tags: "Tags", pct: "Collected %" },
};

export const NG_STATE = {
  back: "All states",
  heading2027: "2027 count",
  heading2023: "2023 record",
  where: "Where it comes from",
  agency: "Source",
  report: "Report",
  dated: "Dated",
  link: "Source",
  extraLink: "Supporting source",
  evidence: "What the source shows",
  notes: "Notes",
  checkedLabel: "Last checked",
  note2023: "The 2023 register is a different publication. It is shown for context and never subtracted from 2027.",
  compareWith: (name: string) => `Compare ${name} with another state`,
  missingTitle: "No 2027 figure yet",
  tags: "Data tags",
  slogan: "State slogan",
};

export const NG_SOURCES = {
  title: "Sources",
  dek: "Every figure links to where it came from. INEC moved its website in 2026 and old file links stopped working, so archived copies are linked beside the originals.",
  h2027: "2027 figures",
  hAnnounced: "Announced figures",
  announcedDek:
    "INEC's chairman read out the preliminary register for 15 states and the national total at a briefing in Abuja on October 6, 2026. INEC has not published the table. Legit.ng reported all 15; Kemi Filani News reported the same ten largest; Naija News printed different numbers for four states.",
  hPu: "Polling unit files",
  puDek: "INEC publishes polling unit figures before governorship elections. The newest is Osun's, for August 15, 2026.",
  h2023: "2023 archive",
  dek2023:
    "INEC's summary of registered voters and collected voter cards for the 2023 general election, published in February 2023. The original link on INEC's site no longer works; the Internet Archive kept a copy.",
  hDates: "Election dates",
  hContext: "Not used for counts",
  context: [
    "INEC's online display of the preliminary register shows individual voters' names and photos, so Register Atlas never reads it.",
    "INEC's results portal (IReV) shows result sheets, not register counts.",
    "INEC's table of completed, valid and invalid registrations for June 2021 to July 2022 is useful background but counts registrations, not the register.",
  ],
  hVisual: "Map, slogans and flag",
  map: "State shapes come from geoBoundaries (NGA ADM1, sourced from GRID3), published under CC BY 4.0.",
  slogans: "State slogans come from Wikipedia's List of Nigerian state nicknames.",
  flag: "The flag of Nigeria comes from Wikimedia Commons and is in the public domain.",
  cols: { state: "State", status: "Status", source: "Source", dated: "Dated", counts: "Counts" },
};

export const NG_METHOD = {
  title: "Method",
  dek: "How the Nigerian figures are gathered, added up and tagged, and what they can and cannot tell you.",
  sections: [
    {
      id: "counted",
      h: "What is counted",
      p: [
        "Each figure is a count from INEC's register of voters: people registered to vote in a state. These are registration records, not unique people.",
        "Voters need a Permanent Voter Card (PVC) to vote. Before each election INEC publishes how many registered voters have collected their card. Collected and uncollected cards are shown beside the register where INEC gives them.",
        "Register Atlas reads published counts. It never collects individual voter records.",
      ],
    },
    {
      id: "editions",
      h: "Two editions",
      p: [
        "The 2023 archive comes from one INEC table, published in February 2023 for the general election of February 25, 2023. It covers all 36 states and the FCT.",
        "The 2027 edition is built as INEC releases figures. INEC certifies the final register on December 15, 2026, and the presidential election is on January 16, 2027. Until the final register is out, a state shows an announced figure, an earlier INEC report, or nothing.",
        "The two editions are never mixed. A 2023 figure is never shown in place of a missing 2027 figure, and we don't calculate change between them.",
      ],
    },
    {
      id: "announced",
      h: "Announced figures",
      p: [
        "On October 6, 2026, INEC's chairman read out preliminary register figures for 15 states and a national total of 103,428,715. INEC has not published the table behind them. Legit.ng reported all 15, and Kemi Filani News reported the same ten largest. Naija News printed different figures for Kano, Kaduna, Rivers and Bauchi. We use the figures Legit.ng gives, which agree with Kemi Filani News wherever both report a state.",
        "Announced figures are marked on the map, in the table and on each state page. When INEC publishes the table, the figures are replaced and the change is listed on the Updates page.",
      ],
    },
    {
      id: "adding-up",
      h: "Adding up polling units",
      p: [
        "When INEC publishes a file with one row per polling unit, we add up every row ourselves and compare the sum with the total INEC prints at the end. Each state page shows the sum by local government area, our total and INEC's.",
        "Osun's file for its August 2026 governorship election has 3,763 polling units in 332 wards and 30 local government areas. The registered voters add up exactly to INEC's total of 2,339,233. The collected and uncollected cards each add up to one more than INEC prints.",
      ],
    },
    {
      id: "tags",
      h: "Data tags",
      p: [
        "Some of INEC's figures don't reconcile. We show them exactly as printed and add a tag instead of correcting them.",
        "Doesn't add up: two figures from the same INEC table disagree. In the 2023 table, collected and uncollected cards should add up to the registered count, but in 16 of 37 rows they don't. The gaps run from 1 (Kwara) to 1,500 (Katsina). The uncollected column adds up to 6,259,231, while INEC prints a total of 6,259,229.",
        "Sources disagree: two INEC publications give different figures for the same thing. INEC's statistics page says Osun's file shows 1,518,485 collected cards; the file itself prints 1,906,390. We use the file, because its rows add up to within one card of its total, and show both figures.",
      ],
    },
    {
      id: "national",
      h: "National totals",
      p: [
        "For 2023, our sum of INEC's 37 state rows is 93,469,008, the same as INEC's printed total.",
        "For 2027, we show INEC's announced national figure and label it as INEC's. We don't add up the 2027 board, because most states have no figure yet and the rest mix announced figures with an earlier report.",
      ],
    },
    {
      id: "map",
      h: "How the map is colored",
      p: [
        "Registered voters and collected cards use five bands: under 1.5 million, 1.5 to 2.5 million, 2.5 to 3.5 million, 3.5 to 5 million, and 5 million or more. Uncollected cards use their own bands, from under 50,000 to 400,000 or more. The colors have no party meaning.",
      ],
    },
    {
      id: "plates",
      h: "Plates",
      p: [
        "The Plates view puts each state's figure on a stylized number plate with the state's slogan, as listed in Wikipedia's List of Nigerian state nicknames. The plates are a way to browse the figures, not a copy of any official plate.",
      ],
    },
    {
      id: "updates",
      h: "How updates work",
      p: [
        "A scheduled check visits INEC's website for the final register, polling unit files and statements. New figures that pass every check are published, and polling unit files are added up again.",
        "Figures with conflicting dates, sums that don't match INEC's total, or unclear definitions wait for a person to review them. Every published change is listed on the Updates page.",
      ],
    },
    {
      id: "csv",
      h: "CSV downloads",
      p: [
        "The download includes the rows currently shown, with each state's counts, status, date and date type, source, polling unit sum and tags. Blank cells mean no figure.",
      ],
    },
  ],
};

export const NG_UPDATES = {
  title: "Updates",
  dek: "Every change to the Nigerian figures, newest first.",
};

export const LANDING = {
  title: "Register Atlas",
  eyebrow: "Official voter registration counts",
  h1: "Two registers, counted state by state.",
  dek: "Pick a country to open its board. Each keeps its own elections, sources and dates, and no figure crosses from one country to the other.",
  editions: "Editions",
  confirmed: (n: number, of: number) => `${n} of ${of} confirmed`,
  legend: {
    ok: "Confirmed from an official report",
    announced: "Announced, document not yet published",
    missing: "Not yet confirmed",
    na: "No voter registration",
  },
  how: [
    ["Official counts only", "Figures come from election offices: state agencies and the EAC in the US, INEC in Nigeria. No individual voter records."],
    ["Added up, then checked", "Where an office publishes county, LGA or polling unit rows, we add them up and check the sum against its own total."],
    ["Gaps stay visible", "Missing counts stay blank, every number keeps its date, and figures that don't add up carry a tag that says so."],
  ],
  footer: "Nonpartisan. Colors show size, never party. Works from published counts only. Flags from Wikimedia Commons, public domain.",
};
