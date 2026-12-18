/**
 * Portfolio highlights — the hand-curated info the startups API doesn't have yet.
 *
 * Edit this file to control what investors see on the portfolio page and the
 * startup teaser pages. Anything left out simply doesn't show, so only add
 * numbers that are verified and genuinely strong. (Meeting rule: no weak
 * metrics — if it doesn't impress, leave it out and let investors reach out.)
 *
 * When the CRM gets these fields, this file can be replaced by API data.
 */

export type BusinessModel = 'B2B' | 'B2C' | 'B2B2C';

export const BUSINESS_MODELS: readonly BusinessModel[] = ['B2B', 'B2C', 'B2B2C'];

export type StartupHighlight = {
  /**
   * Set for startups that have raised outside capital. Funded startups are
   * highlighted on the portfolio grid (green badge + glow) and listed first.
   */
  funding?: {
    /** Lead or notable investor(s), e.g. "BeyondSeed" */
    by?: string;
    /** `by` led the round: the card says "Led by X" instead of "Backed by X". */
    led?: boolean;
    /** Optional amount, e.g. "₹1Cr" — only if verified and strong */
    amount?: string;
    /** Round stage, e.g. "Pre-seed", "Seed", "Pre-Series A", "Series A" */
    stage?: string;
  };
  /** One or more business models; drives the B2B / B2C / B2B2C filter. */
  businessModel?: BusinessModel[];
  /** A single standout line shown as a banner, e.g. "Raised ₹1.1Cr" or "Featured on Shark Tank India". */
  banner?: string;
  /**
   * Flag pre-revenue companies honestly instead of inventing metrics.
   * Some investors look specifically for these.
   */
  preRevenue?: boolean;
  /**
   * Only set this for companies with strong traction.
   * "bootstrapped" = clean cap table, no outside capital yet.
   */
  capital?: 'bootstrapped' | 'vc-fundable';
};

/**
 * Keyed by the startup's URL slug (the last part of /portfolio/<slug>).
 *
 * Example:
 *   squareup: { businessModel: ['B2B'], banner: 'Raised ₹1.1Cr' },
 *   bloc: { businessModel: ['B2C'], preRevenue: true },
 */
export const STARTUP_HIGHLIGHTS: Record<string, StartupHighlight> = {
  // Amounts below are from the case studies on invest.mesaschool.co.in (Dec 2026).
  fyn: { funding: { by: 'BeyondSeed', amount: '₹1Cr', stage: 'Seed' } },
  'mumbai-pav-company': { funding: { by: 'Campus Fund', amount: '₹9Cr', stage: 'Pre-Series A' } },
  noklu: { funding: { by: 'Nikhil Kamath', amount: '~₹14Cr', stage: 'Pre-Seed' } },
  'stealth-1': { funding: { by: 'Inuka Capital', led: true, amount: '$1.5M', stage: 'Pre-Seed' } },
  'stealth-2': { funding: { by: 'Peak XV', led: true, amount: '$2M', stage: 'Pre-Seed' } },
  // Add verified entries here.
};

/** Badge for a funded startup: "Backed by BeyondSeed", or "Raised ₹9Cr" when the investor isn't named. */
export function backedLabel(h: StartupHighlight): string | null {
  if (!h.funding) return null;
  const { by, amount } = h.funding;
  if (by) return `Backed by ${by}`;
  if (amount) return `Raised ${amount}`;
  return 'Backed';
}

/**
 * Card version: the badge shows the round stage ("Seed"), and the line under the
 * name carries who backed it and how much, e.g. "Backed by BeyondSeed · Raised ₹1Cr".
 * Without a stage, the badge falls back to the "Backed by …" label.
 */
export function cardFunding(
  h: StartupHighlight,
): { badge: string; raised: string | null; backedBy: string | null } | null {
  if (!h.funding) return null;
  const { by, led, amount, stage } = h.funding;
  // Same format on every funded card: "Raised Y" on the first line under the
  // name, "Backed by X" on the second (each shown when known).
  return {
    badge: stage ?? backedLabel(h)!,
    raised: amount ? `Raised ${amount}` : null,
    backedBy: by ? `${led ? 'Led' : 'Backed'} by ${by}` : null,
  };
}

/** Full line for a startup's own page, e.g. "Seed · Raised ₹1Cr · Backed by BeyondSeed". */
export function fundingLabel(h: StartupHighlight): string | null {
  if (!h.funding) return null;
  const { by, led, amount, stage } = h.funding;
  const parts = [stage, amount ? `Raised ${amount}` : null, by ? `${led ? 'Led' : 'Backed'} by ${by}` : null].filter(Boolean);
  return parts.length ? parts.join(' · ') : 'Backed';
}

export function highlightFor(slug?: string | null): StartupHighlight {
  return (slug && STARTUP_HIGHLIGHTS[slug]) || {};
}

/* ──────────────────────── Startups not in the CRM yet ──────────────────────── */

/**
 * Portfolio startups that aren't in the CRM yet, so the API doesn't return them.
 * They're added to the grid as teaser cards that open their story on
 * mesaschool.co. Once a startup is added (and published) in the CRM, delete it
 * here so it doesn't appear twice.
 */
export type ExtraStartup = {
  slug: string;
  name: string;
  tagline: string;
  /** Image shown in the logo tile */
  logoUrl?: string;
  cohort?: string;
  /** CRM track value, e.g. "AI Track" / "D2C Track" / "Services Track" */
  serviceTrack?: string;
  sectorName?: string;
  founders: string[];
  /** Where the card links to (opens in a new tab). Leave out for stealth startups. */
  href?: string;
  /** Building in stealth: no name or logo shown; the card shows a lock and points to "Get in touch". */
  stealth?: boolean;
};

export const EXTRA_STARTUPS: ExtraStartup[] = [
  {
    // From the "Startups built at Mesa" case study on invest.mesaschool.co.in / mesaschool.co/msl (Dec 2026)
    slug: 'noklu',
    name: 'Noklu',
    tagline: 'From Shark Tank, to reinvention, to raising ₹14 Crore with Nikhil Kamath',
    logoUrl: '/startups/noklu-logo.png',
    cohort: 'UG Cohort 1',
    founders: ['Dyumna Madan'],
    href: 'https://mesaschool.co/msl/#noklu',
  },
  {
    // Raise amounts confirmed by the MSL team (Dec 2026); names withheld while in stealth.
    slug: 'stealth-1',
    name: 'Stealth Startup',
    tagline: 'Building in stealth. Details shared with investors on request.',
    founders: [],
    stealth: true,
  },
  {
    slug: 'stealth-2',
    name: 'Stealth Startup',
    tagline: 'Building in stealth. Details shared with investors on request.',
    founders: [],
    stealth: true,
  },
];

/* ─────────────────────────── Impact snapshot ─────────────────────────── */

export type ImpactStat = {
  /** Big number, e.g. "₹12Cr+" */
  value: string;
  /** What it counts, e.g. "raised by portfolio startups" */
  label: string;
};

/**
 * Total funding raised across the portfolio — shown as the first, biggest
 * number in the impact snapshot. Leave as null to hide it.
 *
 * Example: { value: '₹12Cr+', label: 'Raised by portfolio startups' }
 */
export const TOTAL_FUNDING_RAISED: ImpactStat | null = {
  // ₹60Cr confirmed by the MSL team (Dec 2026); the investor site still says ₹36Cr.
  value: '₹60Cr',
  label: 'Raised from angels & VCs',
};

/**
 * The rest of the headline numbers for the impact snapshot.
 *
 * Source for all of these (and TOTAL_FUNDING_RAISED): the "Mesa Startup Lab,
 * by the numbers" track record on invest.mesaschool.co.in (checked Dec 2026).
 * Keep the two sites in sync when the numbers change.
 */
export const IMPACT_STATS: ImpactStat[] = [
  { value: '50+', label: 'Startups incubated' },
  { value: '₹66Cr', label: 'ARR of incubating startups' },
  // Also on the investor site, left off here to keep the snapshot to one row:
  // ₹2Cr disbursed in grants · 2 featured on Shark Tank India · 100+ VCs & angels engaged
];

/**
 * Investors who have backed MSL portfolio startups — shown as a
 * "Portfolio startups backed by" row in the impact snapshot.
 */
export type Backer = {
  name: string;
  /** Logo in /public, already light-on-dark unless `invert` is set. */
  logo: string;
  width: number;
  height: number;
  /** An icon-only mark: show the name beside it. */
  mark?: 'circle' | 'plain';
  /** Dark-on-white artwork: invert it so it reads on the dark panel. */
  invert?: boolean;
  /** Text after the logo when the artwork is only the parent brand (Razorpay → "Ventures"). */
  suffix?: string;
  /** Width ÷ height of the whole item when text sits beside the logo, so it is sized like the others. */
  aspect?: number;
  /** Icon mark that is recognisable on its own: show the logo only, no name beside it. */
  hideName?: boolean;
};

// Same order as the "Who has backed our companies" list in the MSL partnership deck.
export const BACKED_BY: Backer[] = [
  { name: 'Campus Fund', logo: '/investors/campus-fund-color.png', width: 2001, height: 764 },
  { name: 'Peak XV', logo: '/investors/peak-xv.svg', width: 481, height: 101 },
  { name: 'BeyondSeed', logo: '/investors/beyondseed-white.png', width: 1473, height: 601 },
  { name: '8i Ventures', logo: '/investors/8i-ventures.png', width: 372, height: 372, mark: 'circle', hideName: true },
  { name: 'Inuka', logo: '/investors/inuka.jpg', width: 281, height: 266, mark: 'plain', invert: true, aspect: 2.6 },
  { name: 'TechU Ventures', logo: '/investors/techu-ventures.png', width: 550, height: 72 },
  { name: 'Razorpay Ventures', logo: '/investors/razorpay.svg', width: 1896, height: 401, suffix: 'Ventures', aspect: 8 },
];

/**
 * Funding wins and milestones to show under the impact numbers.
 * Use real names only once spellings and credit are confirmed.
 *
 * Example: { startup: 'Mumbai Pav Co.', milestone: 'Raised a seed round' }
 * For a stealth raise, leave `startup` out: { milestone: 'Portfolio startup closing a round (stealth)' }
 */
export type PortfolioWin = {
  startup?: string;
  milestone: string;
};

export const PORTFOLIO_WINS: PortfolioWin[] = [
  // Add confirmed wins here.
];

/* ─────────────────────────── In the news ─────────────────────────── */

export type PressItem = {
  outlet: string;
  headline: string;
  kind: 'Article' | 'Podcast' | 'Partner content';
  /** Display date, e.g. "14 Oct 2026" */
  date: string;
  /** Screenshot of the coverage */
  image: string;
  /** Optional link to the piece itself */
  href?: string;
};

/**
 * Press coverage, newest first. Copied from the "In the news" section of
 * invest.mesaschool.co.in (Dec 2026); the screenshots are served from there.
 */
export const PRESS: PressItem[] = [
  {
    outlet: 'The Economic Times · ET Spotlight',
    headline: 'Building Wealth With Fractional Real Estate | FabInvest',
    kind: 'Podcast',
    date: '14 Oct 2026',
    image: 'https://invest.mesaschool.co.in/news/news-et-fabinvest.jpg',
  },
  {
    outlet: 'Brut India × Mesa',
    headline: 'Inside Mesa School of Business, where students are building real startups',
    kind: 'Partner content',
    date: '28 Apr 2026',
    image: 'https://invest.mesaschool.co.in/news/news-brut.jpg',
  },
  {
    outlet: 'SMEStreet',
    headline: "Everaw Nutrition Brings Clean Label Children's Food to Shark Tank India Season 5",
    kind: 'Article',
    date: '11 Mar 2026',
    image: 'https://invest.mesaschool.co.in/news/news-smestreet-everaw.jpg',
  },
  {
    outlet: 'Homegrown',
    headline: "This Valentine's Day, commuters can hail women-driven autos with Sakhi in Bengaluru",
    kind: 'Article',
    date: '13 Feb 2026',
    image: 'https://invest.mesaschool.co.in/news/news-hg-sakhi.jpg',
  },
  {
    outlet: 'ET Online',
    headline:
      'Shark Tank 4: 19-year-old Goa girl backed by Nikhil Kamath wows Namita Thapar, Vineeta Singh. Who is Dyumna Madan?',
    kind: 'Article',
    date: '19 Jan 2025',
    image: 'https://invest.mesaschool.co.in/news/news-et-projectclay.jpg',
  },
];

/** "See all coverage" link under the press row. */
export const PRESS_ALL_COVERAGE_URL = 'https://mesaschool.co/msl#news';

/* ──────────────────────── Venture building partners ──────────────────────── */

export type Partner = { name: string; logo: string; wide?: boolean };

/**
 * Investors, accelerators and programmes that build ventures alongside Mesa.
 * Same list and logos as the "Venture Building Partners" section of
 * invest.mesaschool.co.in (Dec 2026); the logos are served from there.
 */
export const VENTURE_PARTNERS: Partner[] = [
  { name: 'Campus Fund', logo: 'https://invest.mesaschool.co.in/partners/logo-campusfund.png' },
  { name: 'Ideabaaz', logo: 'https://invest.mesaschool.co.in/partners/partner-ideabaaz.png' },
  { name: 'Entrepreneurs First', logo: 'https://invest.mesaschool.co.in/partners/partner-ef.png' },
  { name: 'Atrium VC', logo: 'https://invest.mesaschool.co.in/partners/partner-atrium.png' },
  { name: 'ISVC', logo: 'https://invest.mesaschool.co.in/partners/logo-isvc.png' },
  { name: 'Kalaari Capital', logo: 'https://invest.mesaschool.co.in/partners/partner-kalaari.png' },
  { name: 'BeyondSeed', logo: 'https://invest.mesaschool.co.in/partners/partner-beyondseed.png' },
  { name: 'The Foundery', logo: 'https://invest.mesaschool.co.in/partners/partner-foundery.png', wide: true },
  { name: 'PedalStart', logo: 'https://invest.mesaschool.co.in/partners/partner-pedalstart.png', wide: true },
];

/** Where the "talk to us" buttons send investors. */
export const INVESTOR_CONTACT = {
  email: 'msl@mesaschool.co',
  subject: 'Investor interest — Mesa Startup Lab portfolio',
};
