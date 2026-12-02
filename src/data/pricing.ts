export interface PackageItem {
  id: 'essentials' | 'plus' | 'family';
  name: string;
  priceFormatted: string;
  billingUnit: string;
  badge?: string;
  supportDays: number;
  summary: string;
  inclusions: string[];
}

export const PRICING_DATA = {
  vatStatement: 'All prices exclude VAT. The employer pays the Swayyam service fee.',
  packages: [
    {
      id: 'essentials',
      name: 'ARRIVE ESSENTIALS',
      priceFormatted: '£795',
      billingUnit: 'per hire, excluding VAT',
      supportDays: 30,
      summary:
        'For a UK-region relocation or a single overseas hire with straightforward needs.',
      inclusions: [
        'Day-One Readiness Engine',
        'Multilingual concierge support',
        'SIM, banking and GP coordination',
        'Local orientation',
        'Sponsor-Duty Bridge records',
        '30 days of support',
      ],
    },
    {
      id: 'plus',
      name: 'ARRIVE PLUS',
      priceFormatted: '£1,295',
      billingUnit: 'per hire, excluding VAT',
      badge: 'Core package',
      supportDays: 90,
      summary: 'The core package for a sponsored overseas hire.',
      inclusions: [
        'Everything in Arrive Essentials',
        'Employer-Verified Rental Readiness Pack',
        'Safe-Home Verification',
        'Airport meet on arrival',
        'eVisa and share-code readiness',
        '90-day settlement pulse',
      ],
    },
    {
      id: 'family',
      name: 'FAMILY ARRIVE',
      priceFormatted: '£1,895',
      billingUnit: 'per hire, excluding VAT',
      supportDays: 90,
      summary: 'Includes Arrive Plus with support for a partner and children.',
      inclusions: [
        'Everything in Arrive Plus',
        'Guidance on in-year school applications',
        'Family GP registration support',
        'Partner job-search resources',
      ],
    },
  ] satisfies PackageItem[],
  cohortDiscount: {
    title: 'Cohort discount',
    discountPercent: 15,
    minHires: 5,
    windowDays: 60,
    description:
      '15% off per head for five or more hires arriving within 60 days through the Cohort Arrival Planner.',
  },
  optionalPlatform: {
    title: 'Optional Employer Platform',
    priceRange: '£129–£169',
    billingUnit: 'per month, excluding VAT',
    description:
      '£129–£169 per month, excluding VAT. Includes the Bridge dashboard, pulse surveys and cost ledger for the employer’s sponsored workforce, including staff already in the UK.',
  },
  passThrough: {
    title: 'Pass-through services',
    markupPercent: 8,
    description:
      'Cost plus 8% for temporary accommodation and transfers, invoiced transparently. Kept distinct from package fees and from rent or deposits paid directly to landlords or agents.',
  },
} as const;
