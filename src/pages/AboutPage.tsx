import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { RailSection, SectionKicker } from '../components/BrandMark';

const WHAT_WE_DO = [
  {
    code: '01',
    title: 'Individual Smart Sub-Metering',
    body: 'We install compact 4G LTE (EM114070) or WiFi (EM114084-01) smart sub-meters downstream of a building’s existing main DisCo meter. The property keeps its main utility supply while every individual apartment gains accurate, independent prepaid metering.',
  },
  {
    code: '02',
    title: 'Transparent DisCo Pass-Through Billing',
    body: 'FairShare does not sell or resell electricity and never adds markup to your tariff. Before a tenant pays, the app displays every line item—the exact DisCo rate, any meter installment or shared common-area portion, our service fee, and the exact kWh they will receive.',
  },
  {
    code: '03',
    title: 'Direct Bank Payouts at Checkout',
    body: 'We do not hold landlord or tenant electricity money. Payments split automatically at checkout so electricity and common-area funds settle directly into the property’s verified Payee bank account—with full visibility to residents and a 72-hour protection window if payout details ever change.',
  },
  {
    code: '04',
    title: 'Instant Mobile Top-Ups — Zero 20-Digit Tokens',
    body: 'Tenants never have to punch long token codes into a keypad. Once payment is confirmed, credit is sent over the air directly to the meter within seconds. If grid power is out during a top-up, the credit queues safely and loads the moment power returns.',
  },
  {
    code: '05',
    title: 'Fair Common-Area Cost Sharing',
    body: 'For buildings with shared corridor lights, security lighting, or borehole pumps, FairShare installs one dedicated common-area meter. Its measured usage is divided equally and transparently across occupied flats—never charging tenants for unexplained electrical losses.',
  },
  {
    code: '06',
    title: 'Flexible Meter Financing & 50% Move-Out Buyback',
    body: 'Residents can pay for a smart sub-meter upfront or start with a down payment and repay the remainder gradually through small deductions on each recharge. Once a meter is fully paid off, residents who complete a verified move-out receive 50% of the meter price back.',
  },
];

const VALUES = [
  {
    code: '01',
    title: 'Fairness',
    body: 'Every apartment—including the landlord’s own flat—pays strictly for the electricity it consumes.',
  },
  {
    code: '02',
    title: 'Transparency',
    body: 'Every tariff, fee, payout account, and receipt is visible in plain language before and after every payment.',
  },
  {
    code: '03',
    title: 'Clear Boundaries',
    body: 'Landlords get full read-only building oversight with zero manual remote cut-offs—supply only interrupts automatically at zero balance.',
  },
  {
    code: '04',
    title: 'Built for Lagos & Beyond',
    body: 'Pre-configured meters, automatic cellular SIM data management, and resilient offline recovery engineered for real Nigerian buildings.',
  },
];

export function AboutPage() {
  return (
    <>
      {/* HERO */}
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-20">
        <div className="flex flex-col gap-6 max-w-4xl">
          <SectionKicker scan>ABOUT FAIRSHARE</SectionKicker>
          <h1 className="t-display text-white">
            Building a fairer way to share electricity.
          </h1>
          <p className="text-base md:text-xl text-muted max-w-2xl leading-relaxed">
            Starting in Lagos, Nigeria, FairShare replaces shared-meter guesswork and recurring billing disputes with smart apartment sub-metering, transparent mobile top-ups, and direct payouts.
          </p>
        </div>
      </RailSection>

      {/* WHY WE STARTED + NEW ABOUT HOUSE IMAGE */}
      <RailSection bg="bg-story" innerClassName="py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="border border-line bg-void overflow-hidden">
              <img
                src="/images/editorial/lagos-about-residence.jpg"
                alt="Multi-tenant residential apartment building in Lagos, Nigeria"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionKicker>WHY WE EXIST</SectionKicker>
            <h2 className="t-h2 text-heading">
              Ending the monthly electricity argument in multi-tenant homes.
            </h2>
            <p className="text-base text-heading/85 leading-relaxed">
              Across Lagos and Nigerian cities, thousands of multi-tenant apartment blocks share a single main electricity meter. Without individual apartment measurement, residents are forced into equal cash splits or rough estimates—meaning careful households quietly subsidize heavy appliances in neighboring flats.
            </p>
            <p className="text-sm md:text-base text-muted leading-relaxed">
              For landlords and property managers, the problem is just as exhausting: chasing contributions every month, reconciling utility bills by hand, and trying to prove that shared corridor or pumping costs were divided fairly. FairShare solves both sides at once by pairing smart DIN-rail hardware with a clear, accountable mobile platform.
            </p>
          </div>
        </div>
      </RailSection>

      {/* COMPLETE OVERVIEW OF EVERYTHING WE ARE DOING */}
      <RailSection bg="bg-ink" innerClassName="py-14 md:py-24">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 max-w-3xl">
            <SectionKicker>WHAT WE ARE BUILDING</SectionKicker>
            <h2 className="t-h2 text-heading">
              Everything FairShare handles for your building.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              From office-tested hardware and one-visit installation to automatic SIM upkeep, transparent quotes, and direct bank settlements, every piece works together as one complete system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-line divide-y md:divide-y-0 md:divide-x divide-line bg-band">
            {WHAT_WE_DO.map((item) => (
              <article
                key={item.code}
                className="p-7 md:p-8 border-b border-line flex flex-col gap-4"
              >
                <span className="t-meta text-signal">{item.code}</span>
                <h3 className="text-xl font-medium text-white">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </RailSection>

      {/* HOW DEPLOYMENT WORKS FOR REAL BUILDINGS */}
      <RailSection bg="bg-band" innerClassName="py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionKicker>HOW WE DEPLOY</SectionKicker>
            <h2 className="t-h2 text-heading">
              Pre-tested in our office. Installed cleanly on site.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Every meter is configured, connected, and power-cycle verified in our Lagos office before it is ever issued to a technician. On installation day, our certified installers mount the sub-meters neatly on your building’s distribution rail, scan each QR label to confirm live readings, and onboard every flat in a single visit.
            </p>
            <ul className="flex flex-col gap-3 text-sm text-heading/85">
              {[
                'Works with both 4G LTE (automatic MTN, Airtel & Glo data management) and building WiFi.',
                'Each resident receives private login details automatically via SMS.',
                'If a meter ever needs replacement, your balance and financing history transfer cleanly to the new unit.',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/products" className="btn-terra">
                <span>Explore Our Meters</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-terra-ghost">
                <span>Book a Site Survey</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-line bg-void overflow-hidden">
              <img
                src="/images/editorial/fairshare-din-panel-4g.jpg"
                alt="Four FairShare EM114070 4G LTE smart sub-meters mounted side by side on a distribution DIN rail"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </RailSection>

      {/* CORE VALUES */}
      <RailSection bg="bg-ink" innerClassName="py-14 md:py-24">
        <div className="flex flex-col gap-10">
          <SectionKicker>OUR PRINCIPLES</SectionKicker>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-line divide-y sm:divide-y-0 sm:divide-x divide-line bg-band">
            {VALUES.map((v) => (
              <article key={v.code} className="p-7 flex flex-col gap-3">
                <span className="t-meta text-signal">{v.code}</span>
                <h3 className="text-xl font-medium text-white">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </RailSection>
    </>
  );
}
