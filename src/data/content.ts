export const COMPANY_INFO = {
  name: 'FairShare',
  legalName: 'FairShare Energy Technology',
  domain: 'www.fairshare.ng',
  email: 'fairshareng@gmail.com',
  phoneDisplay: '+234 907 529 3257',
  phoneHref: 'tel:+2349075293257',
  whatsappHref: 'https://wa.me/2349075293257',
  location: 'Lagos, Nigeria',
};

export interface SolutionSegment {
  id: 'landlords' | 'tenants' | 'installers' | 'financing';
  kicker: string;
  title: string;
  headline: string;
  summary: string;
  ctaLabel: string;
  benefits: { title: string; detail: string }[];
}

export const SOLUTION_SEGMENTS: SolutionSegment[] = [
  {
    id: 'landlords',
    kicker: 'FOR LANDLORDS',
    title: 'Property Owners',
    headline: 'Clear building visibility. Zero electricity disputes.',
    summary:
      'See every flat’s electricity usage from your phone while payments settle directly to your verified bank account.',
    ctaLabel: 'Request a survey',
    benefits: [
      {
        title: 'Direct Bank Payouts',
        detail: 'Electricity payments split automatically at checkout straight into your verified bank account.',
      },
      {
        title: 'Per-Flat Visibility',
        detail: 'Track consumption, online meter status, and monthly totals across every apartment.',
      },
      {
        title: 'Shared Common Areas',
        detail: 'Meter corridor lights and borehole pumps separately and share the cost equally across flats.',
      },
      {
        title: 'Easy Tenant Onboarding',
        detail: 'Invite new tenants or a property manager by phone number in seconds.',
      },
    ],
  },
  {
    id: 'tenants',
    kicker: 'FOR TENANTS',
    title: 'Tenants & Residents',
    headline: 'Only your electricity. Only what you use.',
    summary:
      'Buy power from your phone at your building’s exact DisCo rate and receive credit straight on your meter—no 20-digit tokens.',
    ctaLabel: 'Get started',
    benefits: [
      {
        title: 'Exact DisCo Rate',
        detail: 'Zero markup on electricity tariffs. See your exact units before you confirm payment.',
      },
      {
        title: 'Instant Mobile Top-Ups',
        detail: 'Credit lands directly on your meter within seconds—no keypad codes to type.',
      },
      {
        title: 'Real-Time Usage Tracking',
        detail: 'Check your remaining balance, estimated days left, and daily usage anytime.',
      },
      {
        title: 'Full Transparency',
        detail: 'See the verified building payout account, itemized digital receipts, and common-area statements.',
      },
    ],
  },
  {
    id: 'installers',
    kicker: 'FOR INSTALLERS',
    title: 'Certified Installers',
    headline: 'Pre-configured meters. Fast on-site setup.',
    summary:
      'Every meter is tested and ready before it leaves our office. Mount on a standard DIN rail, scan the QR code on your phone, and bind the flat.',
    ctaLabel: 'Partner with us',
    benefits: [
      {
        title: 'Ready Out of the Box',
        detail: 'Zero laptop configuration or vendor software required at the building.',
      },
      {
        title: 'Phone-Based Commissioning',
        detail: 'Survey units, scan meter QR codes, and confirm live readings from your phone browser.',
      },
      {
        title: 'Automatic Occupant Invites',
        detail: 'Registering a flat automatically sends private sign-in credentials to the resident by SMS.',
      },
      {
        title: 'Works on Weak Signal',
        detail: 'Drafts save safely even inside meter rooms with low mobile reception.',
      },
    ],
  },
  {
    id: 'financing',
    kicker: 'METER FINANCING',
    title: 'Flexible Ownership',
    headline: 'Buy your meter outright—or pay gradually as you recharge.',
    summary:
      'Start with a simple down payment and pay off the remainder through small deductions on each top-up, with a 50% buyback when you move out.',
    ctaLabel: 'Ask about financing',
    benefits: [
      {
        title: 'Outright or Pay-As-You-Go',
        detail: 'Choose full upfront ownership or spread payments naturally across your recharges.',
      },
      {
        title: 'Clear Progress Tracking',
        detail: 'View your total price, amount paid, and remaining balance anytime in the app.',
      },
      {
        title: '50% Move-Out Buyback',
        detail: 'Once fully paid, receive 50% of the meter price back upon verified move-out.',
      },
      {
        title: 'Protected Terms',
        detail: 'Your terms are locked from day one with clear, itemized receipts on every recharge.',
      },
    ],
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'general',
    label: 'General',
    items: [
      {
        q: 'Does FairShare replace our main DisCo meter?',
        a: 'No. FairShare sub-meters install downstream of your existing main DisCo meter so every apartment is measured independently.',
      },
      {
        q: 'Does FairShare add any markup to our electricity rate?',
        a: 'Never. Electricity is always calculated at your building’s exact DisCo tariff rate.',
      },
      {
        q: 'Can a landlord switch off a tenant’s light from the app?',
        a: 'No. Landlords can view usage and balances across the building, but cannot manually disconnect any apartment. Power only turns off automatically if a prepaid balance reaches zero.',
      },
    ],
  },
  {
    id: 'billing',
    label: 'Payments & Billing',
    items: [
      {
        q: 'Where does the electricity money go when a tenant pays?',
        a: 'Electricity payments split automatically at checkout straight to the building’s verified bank account—FairShare does not hold your electricity funds.',
      },
      {
        q: 'Do tenants have to punch in 20-digit tokens?',
        a: 'No. Credit is sent directly to the meter over 4G or WiFi within seconds of payment.',
      },
      {
        q: 'What if I pay while power is out?',
        a: 'Your payment is saved safely and loads onto your meter automatically the moment power returns.',
      },
    ],
  },
  {
    id: 'hardware',
    label: 'Meters',
    items: [
      {
        q: 'Which meter should we choose: EM114070 or EM114084-01?',
        a: 'Choose EM114070 (4G LTE) for standard multi-tenant apartments without building WiFi. Choose EM114084-01 (WiFi) for serviced apartments, studios, or tight panels with building WiFi.',
      },
      {
        q: 'Who pays for the 4G SIM data inside the EM114070?',
        a: 'FairShare manages and tops up SIM data automatically as part of the service fee—tenants are never billed separately for meter data.',
      },
    ],
  },
  {
    id: 'installation',
    label: 'Installation',
    items: [
      {
        q: 'How does installation work?',
        a: 'A certified FairShare technician surveys your building, mounts pre-configured meters on your distribution board, verifies live readings, and registers each apartment.',
      },
      {
        q: 'How do tenants and landlords sign in?',
        a: 'Once registered, each resident receives a private one-time password by SMS and sets their personal password on first sign-in.',
      },
    ],
  },
  {
    id: 'financing',
    label: 'Financing & Move-Out',
    items: [
      {
        q: 'Can a tenant pay for a meter in installments?',
        a: 'Yes. Tenants can buy outright or pay a down payment and complete the balance gradually through small deductions on each recharge.',
      },
      {
        q: 'What happens when a tenant moves out?',
        a: 'After a confirmed final reading, tenants who have fully paid for their meter receive 50% of the meter price back.',
      },
    ],
  },
  {
    id: 'common-area',
    label: 'Common Areas',
    items: [
      {
        q: 'How are corridor lights and borehole pumps handled?',
        a: 'Buildings with shared loads can install one dedicated common-area meter whose cost is shared equally and transparently across occupied flats.',
      },
    ],
  },
];
