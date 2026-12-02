import { PRICING_DATA } from './pricing';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Platform', href: '#platform' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Market & Pricing', href: '#market-pricing' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const EXAMPLE_ARRIVAL_EVENTS = [
  {
    event: 'Arrival confirmed',
    recordNote: 'UK arrival logged with timestamp',
    dateLabel: 'Day 0 · 14 Oct, 08:40',
  },
  {
    event: 'First shift recorded',
    recordNote: 'Actual start date verified for HR',
    dateLabel: 'Day 2 · 16 Oct, 09:00',
  },
  {
    event: 'Permanent address updated',
    recordNote: 'Tenancy address added to HR history',
    dateLabel: 'Day 18 · 01 Nov, 15:20',
  },
] as const;

export interface PlatformFeature {
  number: string;
  title: string;
  description: string;
  chain?: string[];
  prominent: boolean;
}

export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    number: '01',
    title: 'Sponsor-Duty Bridge',
    prominent: true,
    description:
      'Turns temporary and permanent address changes, contact updates, arrival dates and first days worked into employer-owned, time-stamped records. Planned alerts flag non-starts and delayed starts, alongside exports for HR or compliance systems. The employer remains responsible for deciding and making any Home Office report.',
  },
  {
    number: '02',
    title: 'Day-One Readiness Engine and Score',
    prominent: true,
    chain: [
      'SIM',
      'UKVI account',
      'share code',
      'rental pack',
      'tenancy',
      'proof of address',
      'banking',
    ],
    description:
      'Sequences 14 arrival tasks according to their dependencies. When a task slips, the planned engine reorders the remaining work. The design includes a 0–100 readiness score, with predictive start-risk modelling planned as a later development.',
  },
  {
    number: '03',
    title: 'Employer-Verified Rental Readiness Pack',
    prominent: true,
    description:
      'Brings together employer-confirmed employment and salary, Certificate of Sponsorship details where applicable, share-code status and a Swayyam reference. Optional guarantor cover may be arranged through providers. Swayyam does not promise that a landlord will accept an application.',
  },
  {
    number: '04',
    title: 'Safe-Home Verification Protocol',
    prominent: true,
    description:
      'Planned checks before a property is recommended include ownership details, applicable council licensing and the agent’s redress-scheme status. Rent and deposits are paid directly to the landlord or agent after contract. Swayyam coordinates the search and holds no client money.',
  },
  {
    number: '05',
    title: 'Multilingual WhatsApp-first Concierge',
    prominent: false,
    description:
      'Planned WhatsApp-first support channel with escalation to a person within two working hours and an arrival-day line operating around the clock. The roadmap includes AI-assisted triage in eight languages, including Hindi, Urdu, Malayalam, Tagalog and Nepali.',
  },
  {
    number: '06',
    title: '30/60/90-Day Settlement Pulse',
    prominent: false,
    description:
      'Consent-based check-ins in the worker’s language. A concern about housing, family isolation or travel to work can reach HR as a category flag. Private conversation text is not shared with HR.',
  },
  {
    number: '07',
    title: 'Cohort Arrival Planner',
    prominent: false,
    description:
      'For five or more hires arriving within 60 days, Swayyam can coordinate block-booked accommodation, shared transfers and group induction. Linked directly to the 15% cohort discount in Employer pricing below.',
  },
  {
    number: '08',
    title: 'Employer Settlement Cost Ledger',
    prominent: false,
    description:
      'Separates employer-borne and worker-borne costs and brings relocation spending together for review by the employer and its adviser. Swayyam does not offer tax relief promises or automated tax decisions.',
  },
];

export const TIMELINE_STAGES = [
  {
    step: '01',
    timing: 'Instruction',
    title: 'Employer submits the hire',
    description:
      'Under a framework agreement, the employer confirms the move once a Certificate of Sponsorship has been assigned or a UK relocation is confirmed. A named case manager takes ownership as part of the planned intake service.',
  },
  {
    step: '02',
    timing: 'Day −30 to Day −1',
    title: 'Pre-arrival',
    description:
      'Review readiness, identify tasks that could hold up the move and coordinate items such as SIM setup, eVisa readiness and the rental pack according to the selected package.',
  },
  {
    step: '03',
    timing: 'Day 0 / Day 1',
    title: 'Arrival & Day One',
    description:
      'Coordinate arrival, accommodation and the first shift. Airport meet is included in Arrive Plus. Capture the actual arrival and start events for the employer.',
  },
  {
    step: '04',
    timing: 'Day 1 to Day 30',
    title: 'Settle',
    description:
      'Support banking, GP registration, National Insurance number arrangements, the commute and school guidance where included. Record relevant contact or address changes.',
  },
  {
    step: '05',
    timing: 'Day 31 to Day 90',
    title: 'Stabilise',
    description:
      'For packages with extended support, use the settlement pulse to identify issues that need follow-up. Arrive Essentials includes 30 days of support; extended 90-day pulse support is included in Arrive Plus and Family Arrive.',
  },
  {
    step: '06',
    timing: 'Case close',
    title: 'Close & report',
    description:
      'The case manager closes the case with an employer evidence pack containing the relevant time-stamped settlement records.',
  },
] as const;

const [essentials, plus, family] = PRICING_DATA.packages;

export const FAQ_ITEMS = [
  {
    question: 'Who is Swayyam for, and who pays?',
    answer:
      'Swayyam is designed for HR leads, founders and operations directors at UK small and medium-sized employers without a dedicated mobility team. The employer pays the Swayyam service fee; the employee is never charged a Swayyam service fee.',
  },
  {
    question: 'Can an employer use Swayyam for a move between UK regions?',
    answer:
      'Yes. Swayyam supports both sponsored overseas hires and employees relocating between UK regions. Arrive Essentials (' +
      essentials.priceFormatted +
      ' ' +
      essentials.billingUnit +
      ') is designed for UK-region relocations or single overseas hires with straightforward needs.',
  },
  {
    question: 'What is the difference between Arrive Essentials, Arrive Plus and Family Arrive?',
    answer: `Arrive Essentials (${essentials.priceFormatted} ${essentials.billingUnit}) covers the Readiness Engine, concierge, SIM, banking and GP coordination, local orientation, Sponsor-Duty Bridge records and ${essentials.supportDays} days of support. Arrive Plus (${plus.priceFormatted} ${plus.billingUnit}, the Core package) adds the Employer-Verified Rental Readiness Pack, Safe-Home Verification, airport meet, eVisa/share-code readiness and the ${plus.supportDays}-day settlement pulse. Family Arrive (${family.priceFormatted} ${family.billingUnit}) includes Arrive Plus plus guidance on in-year school applications, family GP registration and partner job-search resources.`,
  },
  {
    question: 'When does the 15% cohort discount apply?',
    answer: `The ${PRICING_DATA.cohortDiscount.discountPercent}% per-head cohort discount applies when an employer brings ${PRICING_DATA.cohortDiscount.minHires} or more hires arriving within ${PRICING_DATA.cohortDiscount.windowDays} days through the Cohort Arrival Planner.`,
  },
  {
    question: 'What does the optional Employer Platform cost and include?',
    answer: `The optional Employer Platform costs ${PRICING_DATA.optionalPlatform.priceRange} ${PRICING_DATA.optionalPlatform.billingUnit}. It includes the Sponsor-Duty Bridge dashboard, settlement pulse surveys and the Employer Settlement Cost Ledger for the employer’s sponsored workforce, including staff already in the UK.`,
  },
  {
    question: 'Which cities are in the initial launch plan?',
    answer:
      'London and Leicester are the planned Year 1 launch cities, with Birmingham and Manchester planned for Year 2 expansion. Nationwide delivery is not yet available.',
  },
  {
    question: 'Does Swayyam give immigration advice or report to the Home Office?',
    answer:
      'No. Swayyam coordinates practical arrival and settlement and maintains time-stamped employer records. Regulated immigration advisers handle immigration advice, and the employer remains responsible for deciding and making any Home Office report.',
  },
  {
    question: 'Who receives rent and deposits?',
    answer:
      'The worker or employer pays rent and deposits directly to the landlord or letting agent after contract. Swayyam coordinates the search and holds no client money. Optional pass-through services such as temporary accommodation and transfers are invoiced transparently at cost plus ' +
      PRICING_DATA.passThrough.markupPercent +
      '%.',
  },
  {
    question: 'What can HR see from a settlement check-in?',
    answer:
      'Check-ins are consent-based and conducted in the worker’s language. If a worker raises a concern about housing, family isolation or travel to work, HR receives a category-level flag only. Private conversation text is not shared with HR.',
  },
  {
    question: 'What happens when I select Request a Pilot?',
    answer:
      'Submitting the Request a Pilot form records your contact and organisation details so our pilot onboarding team can review your employer pilot interest.',
  },
] as const;
