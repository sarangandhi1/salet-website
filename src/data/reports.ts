// The report catalogue for /reports and /reports/<slug>. One place for names,
// prices, promises and the report-app URL each button goes to, so the nav,
// the pricing tiles and the product pages cannot drift apart.
//
// Every image is a crop of the live sample reports at
// reports.salet.uk/sample/intelligence and /sample/legal-pack, never a mock-up.
//
// Every product sells from reports.salet.uk. ORDER below holds each one's
// order page; a product missing from it stays "Coming soon" and its tile
// collects an email (none today: every product is on sale).

export const APP = 'https://salet.uk';
export const SAMPLE_INTEL = `${APP}/sample/intelligence`;
export const SAMPLE_LEGAL = `${APP}/sample/legal-pack`;

// The full sample of each product, keyed by product key or pricing card id:
// the real product run on a real or example property, so a buyer sees
// exactly what they get before paying. Shown on every tile and card.
const PRO_SAMPLE_LEADS = 'https://pro.salet.uk/sample-leads';
export const FULL_SAMPLE: Record<string, { href: string; label: string }> = {
  basic: { href: SAMPLE_INTEL, label: 'See a full sample report' },
  intelligence: { href: SAMPLE_INTEL, label: 'See a full sample report' },
  five: { href: SAMPLE_INTEL, label: 'See a full sample report' },
  legal: { href: SAMPLE_LEGAL, label: 'See a full sample review' },
  bundle: { href: SAMPLE_LEGAL, label: 'See a full sample review' },
  decision: { href: `${APP}/sample/decision-pack`, label: 'See a full sample Decision Pack' },
  'compare-homes': { href: `${APP}/sample/compare-homes`, label: 'See a finished comparison' },
  shortlist: { href: `${APP}/sample/home-search`, label: 'See a full sample shortlist' },
  'deal-analyser': { href: `${APP}/sample/deal-analyser`, label: 'See a full sample Deal Analyser' },
  hmo: { href: `${APP}/sample/hmo-viability`, label: 'See a full sample HMO report' },
  'auction-lot': { href: `${APP}/sample/auction-lot`, label: 'See a full sample Auction Lot Report' },
  'investor-pass': { href: `${APP}/sample/deal-analyser`, label: 'See a full sample Deal Analyser' },
  'photo-refurb': { href: `${APP}/sample/photo-refurb`, label: 'See a full sample estimate' },
  'pack-builder': { href: `${APP}/sample/investor-pack.pdf`, label: 'See a full sample pack (PDF)' },
  'sourcer-pass': { href: `${APP}/sample/investor-pack.pdf`, label: 'See a full sample pack (PDF)' },
  'valuation-evidence': { href: `${APP}/sample/valuation-evidence`, label: 'See a full sample evidence pack' },
  offmarket: { href: PRO_SAMPLE_LEADS, label: 'See a sample lead sheet' },
  'letter-kit': { href: `${APP}/sample/letter-kit`, label: 'See the full sample kit' },
  'demand-board': { href: `${APP}/sample/demand-board`, label: 'See a sample board' },
  'market-brief': { href: `${APP}/sample/area-brief.pdf`, label: 'See a full sample brief (PDF)' },
  'data-licence': { href: `${APP}/sample/area-data`, label: 'See the sample data' },
  'seller-leads': { href: PRO_SAMPLE_LEADS, label: 'See a sample lead sheet' },
};

export interface Feature {
  img: string;
  title: string;
  line: string;
}

const f = (img: string, title: string, line: string): Feature => ({
  img: `/images/reports/${img}.webp`,
  title,
  line,
});

export const INTEL_FEATURES: Feature[] = [
  f('valuation', 'Recent sales near you', 'The price range the sold evidence supports, with every sale plotted.'),
  f('comparables', 'The sales behind it', 'Each comparable by address, month sold and price per square metre.'),
  f('like-for-like', 'Like for like sales', 'The same type of home at a similar size, as a cross check.'),
  f('stamp-duty', 'Stamp duty you will really pay', 'At both ends of the range, as your only home or an extra one.'),
  f('rent', 'Rent from real local lets', 'Led by actual lettings near the address, not a city average.'),
  f('area-activity', 'Is this area getting busier?', 'How fast homes come to market here against a year ago.'),
  f('flood', 'Flood risk', 'The Environment Agency rating for the postcode.'),
  f('crime', 'Crime by type', 'Recorded offences in the last twelve months, by offence.'),
  f('schools', 'Schools named', 'The nearest state schools, their type and last inspection.'),
  f('planning', 'Planning nearby', 'What the neighbours have applied to build, and the outcome.'),
  f('epc', 'Energy certificate', 'The official rating and floor area for the address.'),
  f('price-paid', 'What has sold here', 'Every registered sale at the address and in the postcode.'),
  f('area-type', 'Who lives around here', 'The neighbourhood type from the 2021 census.'),
  f('hmo', 'Shared housing nearby', 'Licensed houses in multiple occupation on the street.'),
];

export const LEGAL_FEATURES: Feature[] = [
  f('legal-summary', 'The summary first', 'What changes the price, in plain words, before any detail.'),
  f('legal-findings', 'Every finding with its page', 'Graded: changes the price, needs an answer, or worth knowing.'),
  f('legal-absent', 'What the pack does not answer', 'Missing searches and gaps, reported as gaps.'),
  f('legal-questions', 'Questions for your solicitor', 'Ready to send, one per open point.'),
];

export interface Product {
  slug: string | null; // null: no product page of its own
  key: string;
  name: string;
  price: string;
  promise: string;
  points: string[];
  img: string;
  href: string;
  cta: string;
  soon?: boolean;
  popular?: boolean;
  badge?: string;
  unit?: string; // shown beside the price, e.g. "per pack", "30 days"
  rises?: string; // the price from 1 December 2026, shown beside the launch price
  notify?: boolean; // not built yet: the tile collects an email instead of selling
}

export const PRODUCTS: Product[] = [
  {
    slug: null,
    key: 'basic',
    name: 'Basic report',
    price: '£9',
    unit: 'per report',
    promise: 'The public record on any address. Upgrade to full for £10.',
    points: [
      'The energy certificate and floor area',
      'Every Land Registry sale at the address and in the postcode',
      'Who lives around here',
      'What homes nearby rent for',
    ],
    img: '/images/reports/price-paid.webp',
    href: `${APP}/intelligence`,
    cta: 'Get the Basic report',
  },
  {
    slug: 'buyer-intelligence',
    key: 'intelligence',
    name: 'Buyer Intelligence Report',
    price: '£19',
    promise: 'See what every home nearby really sold for.',
    points: [
      'The price range recent sales support',
      'Stamp duty you will really pay',
      'Rent, flood, crime, planning and schools',
      'Is this area getting busier?',
    ],
    img: '/images/reports/valuation.webp',
    href: `${APP}/intelligence`,
    cta: 'Check a property',
    popular: true,
  },
  {
    slug: 'legal-pack',
    key: 'legal',
    name: 'Legal Pack Review',
    price: '£29',
    promise: 'Spot the trap before you bid.',
    points: [
      'Every finding cited to its document and page',
      'What the pack leaves out',
      'Special conditions read clause by clause',
      'Questions to send your solicitor',
    ],
    img: '/images/reports/legal-findings.webp',
    href: `${APP}/legal-pack`,
    cta: 'Upload a legal pack',
  },
  {
    slug: null,
    key: 'bundle',
    name: 'Auction bundle',
    price: '£39',
    promise: 'The home and the paperwork, both checked.',
    points: [
      'One Buyer Intelligence Report',
      'One Legal Pack Review',
      'Save £9 against buying both',
    ],
    img: '/images/reports/legal-summary.webp',
    href: `${APP}/checkout/auction_bundle`,
    cta: 'Buy the bundle',
  },
  {
    slug: 'decision-pack',
    key: 'decision',
    name: 'Decision Pack',
    price: '£69',
    promise: 'Every likely price, fully costed.',
    points: [
      'The full Buyer Intelligence Report',
      'Five price scenarios, each with stamp duty, works and fees',
      'An indicative works budget, line by line',
      'What the figures say, in plain words',
    ],
    img: '/images/reports/dp-scenarios.webp',
    href: `${APP}/decision-pack`,
    cta: 'Get the Decision Pack',
    badge: 'New',
  },
  {
    slug: 'five-pack',
    key: 'five',
    name: '5 report pack',
    price: '£79',
    promise: 'Check your whole shortlist. £15.80 a report.',
    points: [
      'Five Buyer Intelligence Reports',
      'Use them on any five addresses within 12 months',
      '£15.80 a report instead of £19',
    ],
    img: '/images/reports/comparables.webp',
    href: `${APP}/checkout/intelligence_5`,
    cta: 'Buy 5 reports',
    badge: 'New',
  },
];

// The rest of the range. The professional ones (packs, leads, agent tools)
// are sold on Salet Pro. `soon()` defines a product as coming soon with an
// email signup; MORE below switches on every one that has an ORDER page.
const soon = (
  key: string,
  name: string,
  price: string,
  unit: string,
  promise: string,
  points: string[],
  img: string,
): Product => ({
  slug: null,
  key,
  name,
  price,
  unit,
  promise,
  points,
  img: `/images/reports/${img}.webp`,
  href: '',
  cta: 'Tell me when it is live',
  soon: true,
  notify: true,
  badge: 'Coming soon',
});

const BUILT: Product[] = [
  {
    slug: null,
    key: 'bespoke',
    name: 'Bespoke Research',
    price: 'from £500',
    unit: 'per project',
    promise: 'Find the stock nobody else can: freeholds, blocks and whole portfolios.',
    points: ['Freehold and block ownership sweeps', 'Company owned stock and portfolios', 'Scoped and priced before we start'],
    img: '/images/reports/price-paid.webp',
    href: `${APP}/pro/research`,
    cta: 'Scope a project',
  },
  soon('compare-homes', 'Compare Homes', '£28', 'up to 5 homes', 'See which of your homes is the best buy.', ['Up to five homes side by side on the same sold evidence', 'The one priced best against its evidence, named first', 'What to ask the agent about each home'], 'comparables'),
  soon('shortlist', 'Home Search Shortlist', '£149', 'one search', 'We find the homes. You pick.', ['Homes on the market that match your brief', 'Each one priced against its sold evidence', 'Area, flood and schools for every one'], 'area-type'),
  soon('deal-analyser', 'Deal Analyser', '£29', 'per deal', 'Know in minutes if the deal really stacks up.', ['Yield, cash left in and return', 'A stress test on rate and rent', 'Built from local lettings and sold prices'], 'rent'),
  soon('hmo', 'HMO Viability Report', '£29', 'per address', 'Will it work as an HMO? Find out before you buy, not after.', ['Article 4 and licensing for the address', 'Local housing allowance and room rents', 'Licensed HMOs and refusals nearby'], 'hmo'),
  soon('auction-lot', 'Auction Lot Report', '£39', 'per lot', 'Know your maximum bid before the gavel drops.', ['Sold evidence for the lot', 'The highest bid the evidence supports', 'The legal pack read with page references'], 'legal-findings'),
  soon('investor-pass', 'Investor Pass', '£49', '30 days', 'Ten reports, any type, one low price.', ['Any mix of reports', 'One payment, no auto renewal', 'Use them on any address'], 'comparables'),
  soon('pack-builder', 'Investor Pack Builder', '£15', 'per pack', 'Your next deal, packaged in minutes.', ['Your branding on a full PDF pack', 'A one page summary for WhatsApp', 'Returns, comparables and area, all sourced'], 'valuation'),
  soon('offmarket', 'Off-market leads', '£49', '30 days', 'Find deals before Rightmove does.', ['Licences ending and refused plans', 'Homes going to auction, and landlords who must improve the energy rating', 'Addresses only, never owner names'], 'planning'),
  soon('sourcer-pass', 'Sourcer Pass', '£99', '30 days', 'Your next 10 deals, packaged.', ['Ten Investor Pack Builder packs', 'Off-market leads for one area', 'One payment, no auto renewal'], 'price-paid'),
  soon('seller-leads', 'Seller Leads', '£79', '30 days per patch', 'Know who will sell next, before your rivals do.', ['Licences ending and permissions lapsing', 'Refused plans and failed auctions', 'Which sectors are getting busier'], 'area-activity'),
  soon('market-brief', 'Area Market Brief', '£49', '30 days', 'Win more instructions with a brief vendors keep.', ['Activity in your sectors against a year ago', 'Recent sales and what is changing locally', 'Your branding, ready to send'], 'crime'),
  soon('photo-refurb', 'Photo Refurb Estimate', '£15', 'per property', 'Know the refurb bill from the listing photos.', ['Room by room costs from the photos', 'Checked against typical local rates', 'A range, with what drives it'], 'epc'),
  soon('demand-board', 'Buyer Demand Board', '£29', '30 days', 'See exactly what investors want to buy, and where.', ['Live buyer briefs by area', 'Strategy and budget for each', 'No names, ever'], 'area-type'),
  soon('letter-kit', 'Letter Kit', '£19', '30 days', 'Letters that get owners picking up the phone.', ['A letter for each reason an owner might sell', 'A mail merge CSV of this week\u2019s leads', 'Included in the Sourcer Pass'], 'planning'),
  soon('data-licence', 'Area Data Licence', '£199', 'per month', 'Every district, every month, ready to use.', ['Sales and new energy certificates by district', 'How busy each postcode sector is against a year ago', 'As a spreadsheet or a direct connection'], 'area-activity'),
  soon('valuation-evidence', 'Valuation Evidence Pack', '£15', 'per instruction', 'Back every valuation with hard evidence.', ['The comparable sales with dates', 'The energy certificate and floor area', 'The area in one page'], 'like-for-like'),
];

// Order pages for the products in BUILT, all on reports.salet.uk.
export const ORDER: Record<string, { href: string; cta: string }> = {
  'compare-homes': { href: `${APP}/compare-homes`, cta: 'Compare my homes' },
  shortlist: { href: `${APP}/home-search`, cta: 'Start my search' },
  'deal-analyser': { href: `${APP}/deal-analyser`, cta: 'Analyse a deal' },
  hmo: { href: `${APP}/hmo-viability`, cta: 'Check an HMO' },
  'auction-lot': { href: `${APP}/auction-lot`, cta: 'Check a lot' },
  'investor-pass': { href: `${APP}/checkout/investor_pass`, cta: 'Buy the pass' },
  'photo-refurb': { href: `${APP}/photo-refurb`, cta: 'Price the refurb' },
  'pack-builder': { href: `${APP}/pro/investor-pack`, cta: 'Build a pack' },
  'valuation-evidence': { href: `${APP}/pro/valuation-evidence`, cta: 'Order the pack' },
  offmarket: { href: `${APP}/checkout/offmarket_leads`, cta: 'Get leads for my area' },
  'seller-leads': { href: `${APP}/checkout/seller_leads`, cta: 'Get my seller leads' },
  'sourcer-pass': { href: `${APP}/checkout/sourcer_pass`, cta: 'Start my pass' },
  'letter-kit': { href: `${APP}/checkout/letter_kit`, cta: 'Get the Letter Kit' },
  'demand-board': { href: `${APP}/checkout/demand_board`, cta: 'See the board' },
  'data-licence': { href: `${APP}/checkout/area_data`, cta: 'Get the data' },
  'market-brief': { href: `${APP}/checkout/area_brief`, cta: 'Get my brief' },
};

export const MORE: Product[] = BUILT.map((p) =>
  ORDER[p.key] ? { ...p, ...ORDER[p.key], soon: false, notify: false, badge: 'New' } : p,
);

// The landlord sell-or-keep page: no price, it runs on the page itself.
const LANDLORD: Product = {
  slug: null,
  key: 'sell-or-keep',
  name: 'Sell or keep?',
  price: 'No charge',
  unit: 'about a minute, no sign-up',
  promise: 'Keep, sell tenanted or sell empty: all three in pounds.',
  points: [
    'What it would sell for, empty and tenanted',
    'What is left after fees, tax and the mortgage',
    'The income it earns you if you keep it',
    'One line on which way the figures lean',
  ],
  img: '/images/reports/valuation.webp',
  href: `${APP}/landlord`,
  cta: 'Show my three options',
  popular: true,
};

const ALL = [...PRODUCTS, ...MORE, LANDLORD];
export const pick = (...keys: string[]) => keys.map((k) => ALL.find((p) => p.key === k)!);

export interface Audience {
  slug: string;
  label: string; // nav heading
  short: string; // homepage tile line
  img: string;
  title: string;
  description: string; // meta description, about 150 characters
  explainer?: boolean; // show the "how much should I offer?" answers
  h1: string;
  lede: string;
  products: Product[];
  area?: boolean; // list the /area district pages in this audience's menu
  faqs: { q: string; a: string }[];
  service?: string;
}

const REFUND =
  'Yes. Not useful? Full refund, no questions: ask within 30 days of paying and we refund the full amount, with no reason needed. A credit you have not used can also be cancelled within 14 days, and a report that fails to run or comes back with no data is refunded in full.';

export const AUDIENCES: Audience[] = [
  {
    slug: 'home-buyers',
    label: 'Home buyers',
    short: 'Is this house worth the asking price, and is the paperwork clean?',
    img: '/images/reports/valuation.webp',
    title: 'How much should I offer on a house? Buyer reports | Salet',
    description: 'Is the house overpriced? See sold prices on the street, your stamp duty and every catch in the legal pack before you offer. Reports from £9.',
    explainer: true,
    h1: 'Never overpay for your next home',
    lede: 'Sold prices nearby, your stamp duty and every catch in the legal pack, in minutes. Basic £9, full £19.',
    products: pick('basic', 'intelligence', 'legal', 'bundle', 'decision', 'compare-homes', 'shortlist', 'photo-refurb'),
    area: true,
    faqs: [
      { q: 'Is this a valuation?', a: 'No. It is not a RICS valuation or a survey. It reports what the public records show, as a range, so a survey and your own viewing still matter.' },
      { q: 'How fast is it?', a: 'Minutes. Pay, and the report usually lands in a minute or two, in your account and in your inbox.' },
      { q: 'Can I get a refund?', a: REFUND },
      { q: 'Is my data shared?', a: 'No. We do not sell your data and we do not share it with anyone else.' },
    ],
    service: 'Want someone to negotiate for you? Salet also acts as your',
  },
  {
    slug: 'investors',
    label: 'Investors',
    short: 'Rent, yield, HMO rules and auction lots, checked before you buy.',
    img: '/images/reports/rent.webp',
    title: 'Property investor reports: sold prices, rent, yield | Salet',
    description: 'Real sold prices, local rents, HMO rules and auction legal packs checked on any address in England, in minutes. Reports from £9.',
    h1: 'Know the numbers before anyone else does',
    lede: 'Real sold prices and local rents on any address, in minutes.',
    products: pick('intelligence', 'five', 'legal', 'deal-analyser', 'hmo', 'auction-lot', 'investor-pass', 'shortlist', 'photo-refurb'),
    faqs: [
      { q: 'Where do the rents come from?', a: 'Actual lettings near the address lead, with wider area figures beside them as a cross check. Every figure says where it came from and when.' },
      { q: 'Do you predict prices?', a: 'No. The reports show what the evidence supports today, as a range. Nobody has a tested edge on where prices go next, and we do not pretend to.' },
      { q: 'What is a pass?', a: 'One payment for a set number of reports used within 30 days. It does not renew. Real subscriptions only come later.' },
      { q: 'Can I get a refund?', a: REFUND },
    ],
    service: 'Want us to find and negotiate the deal? Salet also acts as your',
  },
  {
    slug: 'landlords',
    label: 'Landlords',
    short: 'Sell or keep? The numbers on your rental, side by side.',
    img: '/images/reports/rent.webp',
    title: 'Should I sell my rental property or keep it? Landlord reports | Salet',
    description: 'See what your rental would sell for, tenanted or empty, what is left after tax and the mortgage, and what it earns if you keep it. Reports from £9.',
    h1: 'Sell it or keep it? See the numbers first',
    lede: 'What it would sell for, what is left after tax and the mortgage, and what it earns if you keep it.',
    products: pick('sell-or-keep', 'intelligence', 'basic', 'hmo', 'deal-analyser', 'photo-refurb'),
    faqs: [
      { q: 'Should I sell my rental property or keep it?', a: 'It depends on what the money tied up in it earns you. Compare the yearly income after letting costs and mortgage interest with what you would have in your hand after a sale, once fees, capital gains tax and the mortgage are paid. The sell or keep page works all three options out for your property.' },
      { q: 'Does a tenant in place lower the sale price?', a: 'Usually, yes. Homes sold with a tenant in place are mostly bought by investors and tend to be priced 10% to 20% under the same home sold empty. The page shows both, and you can change the figure.' },
      { q: 'How much notice must I give a tenant to sell?', a: 'In England, since 1 May 2026, a landlord who wants to sell gives four months notice on the selling ground, and that notice cannot normally end in the first 12 months of the tenancy. Take advice before you serve it.' },
      { q: 'Is this tax advice?', a: 'No. The capital gains tax figure is an estimate from the rates and allowance in force, and your own position may differ. Check it with an accountant before you decide.' },
    ],
  },
];

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug)!;

// Product page copy. Kept beside the catalogue so a price or a name changes
// in one file.
export interface ProductPage {
  title: string;
  h1: string;
  lede: string;
  desc: string; // meta description and structured data; the lede is the short line on the page
  who: string;
  problem: string;
  notIncluded: string[]; // limits, kept for reference; the footer carries the disclaimer
  how: string;
  delivery: string;
  features: Feature[];
  sample: string;
}

export const PAGES: Record<string, ProductPage> = {
  'buyer-intelligence': {
    title: 'Buyer Intelligence Report, £19: house price check | Salet',
    h1: 'Never overpay for a home again',
    lede: 'Sold prices nearby, stamp duty, rent, flood, crime, planning and schools for one address. Full £19, Basic £9.',
    desc: 'What every home nearby really sold for, your stamp duty, rent, flood risk, crime, planning and schools. One address, ready in minutes. £19 launch price, or the Basic report for £9.',
    who: 'Anyone about to offer on a home in England or Wales.',
    problem: 'The asking price is an opinion. Sold prices are facts. This puts them in one place.',
    notIncluded: [
      'Not a RICS valuation or a survey: nobody visits the property',
      'Not advice on what to offer or whether to buy',
      'It cannot see work done since the home last sold, such as an extension',
    ],
    how: 'You give the postcode and house number. We gather the official records, date each one and set the range.',
    delivery: 'A minute or two after you pay: on screen, PDF and email.',
    features: INTEL_FEATURES,
    sample: SAMPLE_INTEL,
  },
  'legal-pack': {
    title: 'Auction legal pack review, £29: spot the traps | Salet',
    h1: 'Spot the trap before you bid',
    lede: 'Upload the pack. We find every hidden cost, missing search and nasty clause, with its page. £29.',
    desc: 'Upload the legal pack. We find every hidden cost, missing search and nasty clause, with the page it is on. £29, paid before it runs.',
    who: 'Auction buyers, and anyone with days to decide.',
    problem: 'A pack can be 300 pages, and the costly part is often what is missing.',
    notIncluded: [
      'Not legal advice: a solicitor must review the pack before you exchange',
      'It reads only the documents you upload',
      'It does not tell you what to bid or whether to buy',
    ],
    how: 'You upload the PDFs. Each finding comes with its document and page, graded by how much it matters.',
    delivery: 'A few minutes after you pay: on screen, PDF and email.',
    features: LEGAL_FEATURES,
    sample: SAMPLE_LEGAL,
  },
  'decision-pack': {
    title: 'Decision Pack, £69: how much should I offer? | Salet',
    h1: 'Walk in knowing your number',
    lede: 'The full report plus every likely price costed: stamp duty, works and fees. £69.',
    desc: 'The full Buyer Intelligence Report plus every likely price costed to the pound: stamp duty, works and fees. No nasty surprises. £69 launch price.',
    who: 'Buyers serious about one property.',
    problem: 'Stamp duty, works and fees move with the price. This adds them up at every likely price.',
    notIncluded: [
      'Not a recommended offer: it never names one right price',
      'Not a RICS valuation, a survey or legal advice',
      'No legal pack review: that is a separate report',
    ],
    how: 'You give the address and tick the works. We cost five prices, from the low end of the sold evidence to the asking price.',
    delivery: 'Minutes after you pay. Have the £19 report? Upgrade for £50.',
    features: [
      f('dp-scenarios', 'What each price would cost you', 'Five prices, each with stamp duty, works and fees, and the total.'),
      f('dp-decision', 'What the figures say', 'Where the asking price sits against the evidence, and any warnings.'),
      f('dp-refurb', 'An indicative works budget', 'Line by line from what you tick, with contingency.'),
      f('dp-fees', 'The usual fees', 'Conveyancing, survey and mortgage costs, as ranges.'),
      f('dp-summary', 'The summary first', 'The whole picture in a few lines, before any detail.'),
      ...INTEL_FEATURES.slice(0, 7),
    ],
    sample: `${APP}/sample/decision-pack`,
  },
  'five-pack': {
    title: '5 house price reports for £79: compare a shortlist | Salet',
    h1: 'Check your whole shortlist. Pick the winner.',
    lede: 'Five full reports for any five homes, within 12 months. £15.80 a report.',
    desc: 'Five full Buyer Intelligence Reports to use on any five homes within 12 months. Just £15.80 a report.',
    who: 'Buyers and investors weighing several homes.',
    problem: 'A shortlist needs the same evidence on each home, laid out the same way.',
    notIncluded: [
      'Not a RICS valuation, a survey or legal advice',
      'Each credit runs one Buyer Intelligence Report on one address',
      'Credits last 12 months from payment; any left then expire without a refund',
      'No legal pack reviews or Decision Packs in this pack',
    ],
    how: 'Each is the full Buyer Intelligence Report, every figure dated and sourced.',
    delivery: 'Each in a minute or two: on screen, PDF and email.',
    features: INTEL_FEATURES.slice(0, 8),
    sample: SAMPLE_INTEL,
  },
};
