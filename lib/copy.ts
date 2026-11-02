// Every user-facing string lives here so wording can be reviewed in one place.
// House rules: plain sentences, no em dashes, numbers over adjectives, blank means unknown.

export const SITE = {
  name: "Register Atlas",
  tagline: "Voter registration counts, added up state by state from official reports.",
  description:
    "Official voter registration counts for every state, summed from county and local figures where the state publishes them, with the date and source of every number.",
  footer: [
    "2026 figures come from state election offices. The 2024 archive comes from the U.S. Election Assistance Commission.",
    "Register Atlas works from published counts. It does not collect or display individual voter records.",
    "Nonpartisan. Colors show size, never party.",
  ],
};

export const NAV = {
  board: "Board",
  album: "Album",
  table: "Table",
  compare: "Compare",
  sources: "Sources",
  method: "Method",
  updates: "Updates",
  skip: "Skip to content",
  editions: { "2026": "2026 midterms", "2024": "2024 archive" },
  editionLabel: "Edition",
  countryLabel: "Country",
};

export const CLOCK = {
  before: (days: number) => `Election day Tuesday, November 3 · ${days === 1 ? "tomorrow" : `in ${days} days`}`,
  today: "Election day · polls open today",
  after: "Election held November 3 · post-election reports arriving",
  checked: (date: string) => `Last checked ${date}`,
  archive: "Election held November 5, 2024",
};

export const STATUS = {
  ok: "Confirmed",
  early: "Earlier report",
  missing: "Not yet confirmed",
  na: "No registration",
};

export const METRIC = {
  label: "Count",
  total: "Total",
  active: "Active",
  inactive: "Inactive",
  long: { total: "total registrations", active: "active registrations", inactive: "inactive registrations" },
  none: (m: string) => `This report has no ${m} count.`,
};

// Date types as the source describes its own date.
export const DATE_TYPE: Record<string, string> = {
  Snapshot: "Count as of",
  "Reporting month": "Reporting month",
  "PDF reporting month": "Reporting month",
  Release: "Released",
  Prepared: "Prepared",
  Announcement: "Announced",
  "Last updated": "Last updated",
};

export const AGG = {
  heading: "How this count is added up",
  sumOf: (n: number, unit: string) => `Sum of ${n.toLocaleString("en-US")} ${unit}`,
  units: { county: "counties", jurisdiction: "local jurisdictions" } as Record<string, string>,
  match: "Matches the state's own total",
  differs: (n: number) => `Differs from the state's own total by ${Math.abs(n).toLocaleString("en-US")}`,
  statewideOnly: "Statewide figure as published. County figures not collected yet.",
  intro2026: (n: number, unit: string, file: string) =>
    `We added up the ${n.toLocaleString("en-US")} ${unit} in the state's own file (${file}) and checked the result against the statewide line in the same report.`,
  intro2024: (n: number) =>
    `The 2024 figure is our sum of the ${n.toLocaleString("en-US")} local jurisdiction${n === 1 ? "" : "s"} this state reported to the federal survey.`,
  derived: "Active plus inactive. The state reports these two counts and no combined total.",
  coloradoPrereg: "Preregistered 16- and 17-year-olds are left out, so the total counts registered voters only.",
  showAll: (n: number) => `Show all ${n.toLocaleString("en-US")}`,
  showFewer: "Show fewer",
  columns: { name: "Name", total: "Total", active: "Active", inactive: "Inactive", share: "Share of state" },
  sumRow: "Our sum",
  publishedRow: "State's own total",
  unavailable: "Not reported",
};

export const BOARD = {
  title2026: "2026 midterms",
  dek2026:
    "A state lights up once we have its registration count from an official report. Where the state publishes county figures, we add them up ourselves and check the sum against the state's total.",
  noNational: (missing: number) =>
    `No national total for 2026. The reports cover different dates, and ${missing} entries have no confirmed figure yet.`,
  title2024: "2024 general election",
  dek2024:
    "Every state reported to one federal survey for the same date, so the whole board is lit. Each state figure is our sum of its local jurisdictions.",
  national2024: (total: string, n: string) => `${total} registrations, summed from ${n} local jurisdictions in the 50 states and D.C.`,
  nationalNote: "These are registration records, not unique people. Someone registered in two states counts twice.",
  ticker: "Newest reports",
  ticker2024: "Largest rolls",
  timeline: "Report dates",
  play: "Play the reports in order",
  pause: "Pause",
  through: (date: string) => `Reports dated on or before ${date}`,
  lit: (n: number) => (n === 1 ? "state lit" : "states lit"),
  oneDate: "One survey, one reference date: November 5, 2024.",
  legendNone: "No confirmed report",
  legendEarly: "Earlier report",
  legendNa: "No registration",
  mapLabel: "Map of the United States. Choose a state to see its count.",
  pick: "Choose a state on the map.",
};

export const READOUT = {
  age: (d: number) => `${d} day${d === 1 ? "" : "s"} old at last check`,
  reportAge: "Report age",
  source: "Source",
  added: "Added up",
  open: (name: string) => `Open ${name}`,
  official: "Official report",
  notIn: "Not yet confirmed",
  notInBody: (name: string) =>
    `We have not confirmed a 2026 count for ${name} from an official report. The 2024 figure is never used in its place.`,
  future: (date: string) => `Report dated ${date}`,
  futureBody: (date: string) => `Move the timeline to ${date} or later to light this state.`,
  na: "North Dakota does not register voters, so there is no roll to count.",
  earlyNote: "This report is from before September, so it is older than most on the board.",
  jurisdictions: "Reported by",
};

export const ALBUM = {
  title: "Album",
  dek2026:
    "One stamp per state. The postmark is the date on the report behind the count. Empty slots are states we have not confirmed yet.",
  dek2024: "Every 2024 stamp carries the same postmark: the federal survey for November 5, 2024.",
  counter: (n: number) => `${n} of 51 stamps`,
  arrange: "Arrange by",
  arrangeBy: { region: "Region", date: "Report date", size: "Size", name: "Name" },
  show: "Show",
  filters: { all: "All", stamped: "Stamped", empty: "Empty slots" },
  awaiting: "Awaiting",
  noRegister: "No register",
  earlyMark: "Earlier report",
  dateGroups: { early: "February to May", sep: "September", oct1: "October 1 to 15", oct2: "October 16 to 31", none: "Not yet confirmed" },
  sizeGroups: ["Under 1 million", "1 to 3 million", "3 to 6 million", "6 to 10 million", "10 million and over"],
  noCount: "No total",
  from: (src: string) => `From the ${src}`,
  empty: "No stamps match this filter.",
  showAll: "Show all stamps",
};

export const TABLE = {
  title: "Table",
  dek: "All 51 entries with their sources. A blank cell means no confirmed figure. It never means zero.",
  search: "Find a state",
  searchHint: "Name or abbreviation",
  region: "Region",
  allRegions: "All regions",
  download: "Download CSV",
  downloaded: (n: number) => `CSV saved with ${n} row${n === 1 ? "" : "s"}.`,
  empty: (q: string) => `No state matches "${q}".`,
  clear: "Clear search",
  swipe: "Swipe for more columns",
  rows: (n: number) => `${n} of 51 shown`,
  cols: {
    state: "State",
    total: "Total",
    active: "Active",
    inactive: "Inactive",
    added: "Added up",
    date: "Report date",
    status: "Status",
    source: "Source",
    jurisdictions: "Jurisdictions",
  },
  sortBy: (c: string) => `Sort by ${c}`,
};

export const COMPARE = {
  title: "Compare",
  dek: "Pick up to four states. Their 2024 figures sit beside 2026 for context. We don't calculate change between the two, because the sources and definitions differ.",
  add: "Add a state",
  addPlaceholder: "Choose a state",
  remove: (n: string) => `Remove ${n}`,
  limit: "Four states is the limit. Remove one to add another.",
  empty: "Choose two to four states to compare.",
  rows: {
    status: "Status",
    total: "Total",
    active: "Active",
    inactive: "Inactive",
    added: "Added up",
    date: "Report date",
    source: "Source",
    t24: "2024 total",
    a24: "2024 active",
    i24: "2024 inactive",
    j24: "2024 jurisdictions",
  },
  section2026: "2026",
  section2024: "2024 archive",
};

export const STATE = {
  back: "All states",
  heading2026: "2026 count",
  where: "Where it comes from",
  agency: "Agency",
  report: "Report",
  dated: "Dated",
  link: "Official report",
  extraLink: "Supporting source",
  evidence: "What the report shows",
  notes: "Notes",
  followUp: "Still to check",
  heading2024: "2024 record",
  note2024:
    "The 2024 survey is a different source with its own definitions. It is shown for context and never subtracted from 2026.",
  coverage: (r: number, n: number, m: string) => `${r} of ${n} jurisdictions reported a ${m} count.`,
  compareWith: (name: string) => `Compare ${name} with another state`,
  missingTitle: "No confirmed 2026 count yet",
  checked: (date: string) => `Last checked ${date}`,
  checkedLabel: "Last checked",
  flagCredit: "Flag image: Wikimedia Commons",
  noRegistration: "North Dakota has no voter registration, so it has no count in either edition.",
};

export const SOURCES = {
  title: "Sources",
  dek: "Every 2026 count links to the official report it came from. Agencies move and replace files, so each link shows the date we last checked it.",
  h2026: "2026 state reports",
  h2026Missing: "States without a confirmed 2026 report",
  missingDek: "Where we found an official source but could not confirm a count from it, the note says so.",
  h2024: "2024 federal survey",
  dek2024:
    "The U.S. Election Assistance Commission's Election Administration and Voting Survey collects counts from every local election office. We use version 2.0, released February 12, 2026.",
  hContext: "Not used for counts",
  census:
    "The Census Bureau's Current Population Survey estimates how many people say they are registered. It surveys people rather than counting registration records, so neither edition uses it.",
  hVisual: "Map and flags",
  map: "State shapes come from us-atlas, version 3, published under the ISC license.",
  flags: "Flag images come from Wikimedia Commons. Each file's page and license are listed below.",
  cols: { state: "State", agency: "Agency", report: "Report", dated: "Dated", counts: "Counts", checked: "Last checked" },
  none: "None confirmed",
};

export const METHOD = {
  title: "Method",
  dek: "How the counts are gathered, added up and checked, and what they can and cannot tell you.",
  sections: [
    {
      id: "counted",
      h: "What is counted",
      p: [
        "Each figure is a count of voter registration records as the state or its local offices report them. These are records, not unique people. Someone registered in two states appears in both.",
        "Register Atlas reads published counts. It never collects individual voter records.",
      ],
    },
    {
      id: "adding-up",
      h: "Adding up the counts",
      p: [
        "When a state publishes figures for each county or local jurisdiction, we add them up ourselves and compare the sum with the statewide line in the same report. The state page shows every county, our sum, and whether it matches.",
        "For 2024, every state figure is our sum of the local jurisdictions in the federal survey. All 51 sums match the survey's published state totals.",
        "Some states publish only a statewide figure. Those entries say so, and we collect county figures for them as reports allow.",
      ],
    },
    {
      id: "status",
      h: "Total, active and inactive",
      p: [
        "Active registrations belong to voters in good standing. Inactive usually means the election office mailed the voter and got no reply. In most states an inactive voter can still vote after confirming their address.",
        "Some reports give only a total, and some give only active voters. A missing count stays blank. We never calculate inactive as total minus active.",
        "Arizona and Colorado publish active and inactive counts but no combined total, so their totals are the two added together. Colorado's published grand total also includes 120,236 preregistered 16- and 17-year-olds, whom we leave out.",
      ],
    },
    {
      id: "no-national",
      h: "Why 2026 has no national total",
      p: [
        "The 2026 counts come from separate state reports with different dates, and many states have no confirmed figure yet. Adding them up would mix dates and definitions and leave out tens of millions of voters.",
        "The 2024 archive comes from one survey with one reference date, so it does show a national total.",
      ],
    },
    {
      id: "dates",
      h: "Report dates",
      p: [
        "Each count carries the date its source gives and the kind of date it is: the day the count was taken, a reporting month, a release date, or the day a page was last updated. A release date is not the day the count was taken.",
        "Reports dated before September 2026, or counts taken for a primary, are marked as earlier reports.",
      ],
    },
    {
      id: "discrepancies",
      h: "Known discrepancies",
      p: [
        "Utah's published total is 3 higher than its active and inactive counts added together. Virginia's detailed report gives 6,467,337 while its web page gives 6,467,313. Kentucky's index dates its report October 9, while the report itself is headed September. We show the figure in the detailed report and keep the difference visible rather than forcing the numbers to agree.",
      ],
    },
    {
      id: "map",
      h: "How the map is colored",
      p: [
        "Five bands by size of the selected count: under 1 million, 1 to 3 million, 3 to 6 million, 6 to 10 million, and 10 million or more. The colors have no party meaning. The map shows the size of each roll and is not a registration rate.",
      ],
    },
    {
      id: "updates",
      h: "How updates work",
      p: [
        "A scheduled check visits each state's official source, saves a copy of any new report, and reads its counts. New figures that pass every check are published automatically, and county figures are added up again.",
        "Figures with conflicting dates, sums that don't match the statewide line, or unclear definitions wait for a person to review them. Every published change is listed on the Updates page.",
      ],
    },
    {
      id: "scope",
      h: "What is left out",
      p: [
        "The five U.S. territories are outside the state counts. Turnout, election results, party registration and registration rates are outside this project.",
      ],
    },
    {
      id: "csv",
      h: "CSV downloads",
      p: [
        "The download includes the rows currently shown, with each state's counts, report date and date type, source, whether the total was derived, our county sum, and the note. Blank cells mean no figure.",
      ],
    },
  ],
};

export const UPDATES = {
  title: "Updates",
  dek: "Every change to the counts, newest first. Checks that found nothing new are listed too, so you can see when each state was last looked at.",
  changed: "Changed",
  added: "Added",
  checked: "Checked, no change",
  held: "Held for review",
  empty: "No updates yet.",
};

export const ERRORS = {
  notFoundTitle: "Nothing here",
  notFound: "There is no page at this address.",
  home: "Choose a country",
  state404: "There is no state with that abbreviation.",
  loadTitle: "The counts didn't load",
  load: "Check your connection and try again.",
  retry: "Try again",
};
