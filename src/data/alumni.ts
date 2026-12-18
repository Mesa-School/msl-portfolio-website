/** Where every "Come back and build" button sends alumni: the MSL alumni application form. */
export const ALUMNI_APPLY_URL = 'https://forms.gle/oMEgniKEqJrV2huS6';

/** The founder story the page is built around. */
export const ALUMNI_SPOTLIGHT = {
  // TODO: add their company name and a photo.
  label: 'Varun & Raghav · Mesa founding batch',
  backer: { name: 'Inuka Capital', logo: '/investors/inuka.jpg', width: 281, height: 266 },
  headline: 'Left Stripe. Came back to Mesa. Raised $1.5M.',
  summary:
    'Varun and Raghav are from Mesa’s founding batch. After Mesa, operator years at Stripe showed them how a world-class company ships, sells and scales. Then they came back to Mesa Startup Lab to build their own company, and closed a $1.5M round.',
  steps: [
    { when: 'Mesa', what: 'Founding batch at Mesa School of Business' },
    { when: 'Stripe', what: 'Operator years at one of the best-run companies in the world' },
    { when: 'Back at MSL', what: 'Came back to build, with a senior founder as mentor' },
    { when: '$1.5M raised', what: 'Closed the round and are building full time' },
  ],
};

/**
 * More founders who built with MSL, shown after "Why alumni".
 * TODO: add Aastha's company, batch and photo once she agrees to be named in full.
 */
export const ALUMNI_STORIES = [
  {
    name: 'Aastha',
    backer: { verb: 'Led by', name: 'Peak XV', logo: '/investors/peak-xv.svg', width: 481, height: 101 },
    raised: '$2M',
    line: 'Came back to Mesa Startup Lab to build her company, and raised a $2M round.',
  },
  {
    name: 'FYN Wellness',
    backer: { verb: 'Backed by', name: 'BeyondSeed', logo: '/investors/beyondseed-white.png', width: 1473, height: 601 },
    raised: '₹1Cr',
    line: 'India’s first cellular nutrition brand, built at Mesa Startup Lab. Raised ₹1Cr.',
  },
];

/** Why an operator background is an advantage, not a detour. */
export const OPERATOR_EDGE = [
  {
    title: 'You’ve seen good up close',
    body: 'You know what a great team, a clean launch and a real sales process look like. Most first-time founders are still guessing.',
  },
  {
    title: 'You know a problem from the inside',
    body: 'The workaround your team hated, the tool nobody built, the customer everyone ignored. That is where good companies start.',
  },
  {
    title: 'You already have a network',
    body: 'Former colleagues are your first hires, first customers and first angels. Investors notice that.',
  },
  {
    title: 'Investors back it',
    body: 'An operator who has shipped at scale is easier to back. Our alumni raise on that story.',
  },
];

/** What every MSL founder gets. Source: MSL partnership deck, Dec 2026. */
/** A logo shown on a "What you get" card. `mark` logos are icons, so their name is printed next to them. */
export type PerkLogo = { name: string; src: string; width: number; height: number; mark?: boolean };

export const WHAT_YOU_GET: { title: string; body: string; logos?: PerkLogo[] }[] = [
  {
    title: 'A senior founder in your corner',
    body: 'A dedicated senior founder as your principal mentor, working closely with you through the first year. Mesa covers the cost.',
  },
  {
    title: 'Up to $40K in AI credits',
    body: 'Per team, through Google Cloud, Anthropic and Microsoft Azure.',
    logos: [
      { name: 'Google Cloud', src: '/brands/googlecloud.svg', width: 24, height: 24, mark: true },
      { name: 'Anthropic', src: '/brands/anthropic.svg', width: 24, height: 24, mark: true },
      { name: 'Microsoft Azure', src: '/brands/microsoft.svg', width: 24, height: 24, mark: true },
    ],
  },
  {
    title: 'Up to $10–20K in cash grants',
    body: 'Per team, per year. Merit-based.',
  },
  {
    title: '150+ VCs on campus',
    body: 'Investor Day, Demo Day and warm intros to the funds that already back our companies.',
  },
  {
    title: 'Operators on call',
    body: 'Growth and product specialists, weekly AI workshops, build-a-thons and on-call AI specialists.',
  },
  {
    title: 'A place to build',
    body: 'Access to the MSL Building Zone, a big workspace on campus for founders to build every day.',
  },
];

/** How coming back works. */
export const HOW_IT_WORKS: { step: string; title: string; body: string; href?: string }[] = [
  {
    step: '01',
    title: 'Fill the MSL Inroads form',
    body: 'Your first step. Tell us what you do today and what you want to build. An idea is great; a problem you can’t stop thinking about is enough.',
    href: ALUMNI_APPLY_URL,
  },
  {
    step: '02',
    title: 'Founder-led selection',
    body: 'Then you meet founders, not a panel. Around 300 teams apply each cohort and about 8% get in.',
  },
  {
    step: '03',
    title: '12 months of building',
    body: 'Real customers, a senior founder as mentor, operators and AI credits from week one.',
  },
  {
    step: '04',
    title: 'Investor Day and Demo Day',
    body: 'Pitch to the 150+ VCs who come to campus. Our founders have raised ₹60Cr+ from outside investors.',
  },
];

/** Straight answers to the questions that stop people leaving a job. Facts from the deck only. */
export const ALUMNI_FAQ = [
  {
    q: 'Do I need a co-founder?',
    a: 'No. MSL teams are one to three founders, and plenty of our companies started solo.',
  },
  {
    q: 'Where is it?',
    a: 'On the Mesa campus in Bengaluru, with workspace for every team.',
  },
  {
    q: 'What does it cost me?',
    a: 'Your mentor’s time is covered by Mesa, and teams get AI credits and merit-based cash grants. Write to us for the full terms.',
  },
  {
    q: 'How selective is it?',
    a: 'About 300 teams apply each cohort and around 8% get in, after a founder-led selection.',
  },
  {
    q: 'What kind of companies?',
    a: 'AI-first products, services and platforms, and D2C and consumer brands. See the portfolio for what alumni are building now.',
  },
];

/**
 * Photos from the MSL page on mesaschool.co (mesaschool.co/msl), resized into
 * public/alumni. Alt text follows the captions used there.
 */
export const ALUMNI_PHOTOS = {
  corridor: { src: '/alumni/cover-corridor-portrait.jpg', alt: 'A corridor at Mesa’s campus leading to the lit Mesa logo' },
  stage: { src: '/alumni/res-hero2.jpg', alt: 'Ghazal Alagh in conversation with Dyumna Madan on stage in front of the Mesa School of Business wall' },
  hero: { src: '/alumni/hero-corridor.jpg', alt: 'The lit Mesa logo at the end of a corridor on campus' },
};

/** Demo Day: same video, cover and visiting VCs as the Demo Day section on mesaschool.co. */
export const DEMO_DAY = {
  videoId: 'wTF6DM7GmZU',
  cover: '/demo-day/cover.webp',
  title: 'MSL Demo Day: students pitch to India’s top 1% VCs, Class of 2025',
  stats: [
    { value: '150+', label: 'VCs on campus' },
    { value: '20+', label: 'Startups pitched' },
  ],
  vcs: [
    { name: 'Elevation', logo: '/demo-day/elevation.webp' },
    { name: 'Antler', logo: '/demo-day/antler.webp' },
    { name: 'Blume', logo: '/demo-day/blume.webp' },
    { name: 'Titan Capital', logo: '/demo-day/titan-capital.webp' },
    { name: 'Fireside Ventures', logo: '/demo-day/fireside.webp' },
    { name: 'Campus Fund', logo: '/demo-day/campus-fund.webp' },
    { name: 'Waterbridge Ventures', logo: '/demo-day/waterbridge.webp' },
    { name: 'Spring Marketing Capital', logo: '/demo-day/spring.webp' },
    { name: 'WTFund', logo: '/demo-day/wtfund.webp' },
    { name: 'Peer Capital', logo: '/demo-day/peer-capital.webp' },
    { name: 'Idea Spring Capital', logo: '/demo-day/ideaspring.webp' },
    { name: 'Huddle Ventures', logo: '/demo-day/huddle.webp' },
  ],
};
