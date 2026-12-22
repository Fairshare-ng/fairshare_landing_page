import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, Check, Download } from 'lucide-react';
import { formatMeterPrice, METER_PRODUCTS, type MeterProduct } from '../data/products';
import { JunctionNodes, RailSection, SectionKicker } from '../components/BrandMark';
import { HardwareViewerModal } from '../components/HardwareViewerModal';
import { DatasheetModal } from '../components/DatasheetModal';
import { AppPreviewSection } from '../components/AppPreviewSection';

const HOME_METERS = [
  {
    meter: METER_PRODUCTS[0],
    kicker: '4G LTE SMART SUB-METER',
    blurb:
      'Built-in 4G LTE connectivity for multi-tenant buildings without property WiFi. Connects automatically and tops up directly from your phone.',
  },
  {
    meter: METER_PRODUCTS[1],
    kicker: 'WIFI SMART SUB-METER',
    blurb:
      'Ultra-slim DIN-rail design for serviced flats and compact distribution boards. Quick setup with instant mobile recharges.',
  },
];

export function HomePage() {
  const [viewerMeter, setViewerMeter] = useState<MeterProduct | null>(null);
  const [datasheetMeter, setDatasheetMeter] = useState<MeterProduct | null>(null);

  return (
    <>
      {/* 01 · RESPONSIVE CINEMATIC HERO (DEDICATED CLEAN STACK ON MOBILE, FULL-BLEED ON TABLET/DESKTOP) */}
      <section className="relative md:min-h-[82svh] md:max-h-[840px] lg:min-h-[100svh] lg:max-h-none bg-void border-b border-line flex flex-col justify-end overflow-hidden">
        {/* Tablet/Desktop Background Studio Visual */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <img
            src="/images/meters/4g/em114070-hero-studio.jpg"
            alt="FairShare EM114070 smart electricity sub-meter"
            className="w-full h-full object-cover object-[66%_28%] lg:object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-void/65 lg:via-void/35 to-void/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-void/92 via-void/40 to-transparent" />
        </div>

        <div className="rail-inner relative z-10 flex-1 flex flex-col justify-between pt-20 sm:pt-24 md:pt-28 pb-10 sm:pb-12 md:pb-14 px-4 sm:px-7 md:px-10 lg:px-14">
          <div className="pt-2">
            <SectionKicker scan>LAGOS, NIGERIA</SectionKicker>
          </div>

          {/* Mobile-only clean unobstructed studio hardware plate */}
          <div className="md:hidden my-5 -mx-4 sm:-mx-7 border-y border-line bg-void overflow-hidden">
            <img
              src="/images/meters/4g/em114070-hero-studio.jpg"
              alt="FairShare EM114070 smart electricity sub-meter"
              className="w-full aspect-[16/10] object-cover object-[65%_center]"
            />
          </div>

          <div className="md:mt-auto md:pt-20 max-w-2xl flex flex-col gap-5 md:gap-6 animate-spec-in">
            <h1 className="t-display text-white">
              Electricity.
              <br />
              Measured Fairly.
            </h1>
            <p className="text-[15px] sm:text-base md:text-xl text-heading/80 max-w-lg leading-relaxed">
              Smart electricity sub-metering that gives every tenant control over what they use and every landlord clear visibility.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link to="/contact" className="btn-terra">
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a href="#meters" className="btn-terra-ghost">
                <span>Explore Meters</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · MISSION & THE PROBLEM */}
      <RailSection bg="bg-story" innerClassName="py-14 sm:py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="border border-line bg-void overflow-hidden">
              <img
                src="/images/editorial/lagos-apartments-stitch.jpg"
                alt="Multi-tenant residential apartment building in Lagos"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6">
            <SectionKicker>OUR MISSION</SectionKicker>
            <h2 className="t-h2 text-heading">
              One meter. Multiple flats. One unfair bill.
            </h2>
            <p className="text-[15px] md:text-lg text-muted leading-relaxed">
              When apartments share a single electricity meter, careful tenants pay for power they never used and landlords get stuck settling monthly arguments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-line">
              {[
                { title: 'Exact usage', desc: 'Every flat pays strictly for its own power.' },
                { title: 'Zero markup', desc: 'Billed at your building’s exact DisCo rate.' },
                { title: 'Direct payouts', desc: 'Payments settle straight to the building’s bank.' },
              ].map((pt) => (
                <div key={pt.title} className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-white">{pt.title}</span>
                  <span className="text-xs text-muted leading-relaxed">{pt.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RailSection>

      {/* 03 · OUR METERS */}
      <div id="meters">
        {HOME_METERS.map(({ meter, kicker, blurb }, idx) => (
          <section
            key={meter.slug}
            className={`rail-frame ${idx % 2 === 0 ? 'bg-band' : 'bg-ink'} border-b border-line`}
          >
            <div className="rail-inner relative">
              <JunctionNodes position="top" />

              {/* Full-bleed Studio Visual tuned across mobile, tablet & desktop */}
              <div className="relative h-[260px] sm:h-[340px] md:h-[430px] lg:h-[52vh] lg:min-h-[380px] lg:max-h-[560px] bg-void border-b border-line overflow-hidden flex items-end">
                <img
                  src={meter.heroStudioImage}
                  alt={meter.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />

                <div className="relative z-10 w-full px-4 sm:px-7 md:px-10 lg:px-14 pb-4 sm:pb-6 md:pb-8 flex flex-wrap items-end justify-between gap-3">
                  <h2 className="t-h2 text-white">
                    FairShare <span className="whitespace-nowrap">{meter.model}</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setViewerMeter(meter)}
                    className="inline-flex items-center gap-2 rounded-full bg-void/85 hover:bg-white hover:text-void text-heading border border-white/25 px-3.5 sm:px-5 py-2 sm:py-2.5 backdrop-blur-md font-mono text-[11px] sm:text-xs uppercase tracking-[0.08em] transition-colors"
                  >
                    <Box className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-cube-spin" />
                    <span>Inspect Angles</span>
                  </button>
                </div>
              </div>

              {/* Minimal Editorial Strip */}
              <div className="px-4 sm:px-7 md:px-10 lg:px-14 py-8 md:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8">
                <div className="flex flex-col gap-2.5 max-w-xl">
                  <SectionKicker>{kicker}</SectionKicker>
                  <p className="text-[15px] md:text-lg text-heading/85 leading-relaxed">
                    {blurb}
                  </p>
                  <p className="font-mono text-base font-semibold text-signal">
                    Meter price: {formatMeterPrice(meter.priceNaira)}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                  <Link to={`/products/${meter.slug}`} className="btn-terra">
                    <span>Explore Product</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={meter.datasheet.url}
                    download={meter.datasheet.filename}
                    className="btn-terra-ghost"
                  >
                    <Download className="w-4 h-4 text-signal" />
                    <span>Spec Sheet (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* 04 · THE FAIRSHARE APP (SINGLE-SCREEN DUAL-PHONE SHOWCASE) */}
      <RailSection bg="bg-ink" innerClassName="py-8 sm:py-10 md:py-12 lg:py-14">
        <div className="flex flex-col gap-3.5 sm:gap-4 md:gap-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 md:gap-4">
            <div className="flex flex-col gap-1.5 max-w-xl">
              <SectionKicker>THE FAIRSHARE APP</SectionKicker>
              <h2 className="font-sans font-medium text-[clamp(24px,3.2vw,42px)] leading-[1.06] tracking-[-0.03em] text-heading">
                Your energy. Connected.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
              One clean mobile app—built for landlords overseeing the building and tenants topping up their flats.
            </p>
          </div>
          <AppPreviewSection />
        </div>
      </RailSection>

      {/* 05 · TWO EXPERIENCES */}
      <section className="rail-frame bg-story border-b border-line">
        <div className="rail-inner relative grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line">
          <JunctionNodes position="top" />

          {/* For Landlords */}
          <div className="p-6 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-between gap-8 bg-ink">
            <div className="flex flex-col gap-4">
              <SectionKicker>FOR LANDLORDS</SectionKicker>
              <h2 className="t-h2 text-white">Complete building visibility.</h2>
              <ul className="flex flex-col gap-3 pt-1 text-sm md:text-base text-muted">
                {[
                  'See real-time electricity usage across every flat.',
                  'Receive automatic payouts straight to your bank account.',
                  'Share corridor and borehole power fairly across units.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-signal shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Link to="/solutions/landlords" className="btn-terra w-full sm:w-auto">
                <span>For Property Owners</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* For Tenants */}
          <div className="p-6 sm:p-8 md:p-10 lg:p-14 flex flex-col justify-between gap-8 bg-band">
            <div className="flex flex-col gap-4">
              <SectionKicker>FOR TENANTS</SectionKicker>
              <h2 className="t-h2 text-white">Your power. Your control.</h2>
              <ul className="flex flex-col gap-3 pt-1 text-sm md:text-base text-muted">
                {[
                  'Pay only for your own apartment at the exact DisCo rate.',
                  'Top up in seconds from your phone—no 20-digit tokens.',
                  'Track your balance, daily usage, and digital receipts anytime.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-signal shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Link to="/solutions/tenants" className="btn-terra-ghost w-full sm:w-auto">
                <span>For Tenants</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · FOUR SIMPLE STEPS */}
      <RailSection bg="bg-ink" innerClassName="py-14 sm:py-16 md:py-24">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="flex flex-col gap-2.5 max-w-xl">
              <SectionKicker>HOW IT WORKS</SectionKicker>
              <h2 className="t-h2 text-heading">Four steps to fair power.</h2>
            </div>
            <Link to="/how-it-works" className="btn-terra-ghost self-start sm:self-auto">
              <span>Learn More</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { step: '01', title: 'Install', desc: 'Sub-meters fit neatly beside your existing main meter.' },
              { step: '02', title: 'Connect', desc: 'Each meter links automatically over 4G or WiFi.' },
              { step: '03', title: 'Monitor', desc: 'Tenants and landlords view usage live on mobile.' },
              { step: '04', title: 'Top Up', desc: 'Buy power in seconds and credit loads automatically.' },
            ].map((s) => (
              <div key={s.step} className="border-t border-white/25 pt-4 flex flex-col gap-1.5">
                <span className="t-meta text-signal">{s.step}</span>
                <h3 className="text-lg md:text-xl font-medium text-white">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </RailSection>

      <HardwareViewerModal
        meter={viewerMeter}
        onClose={() => setViewerMeter(null)}
        onOpenDatasheet={(m) => setDatasheetMeter(m)}
      />
      <DatasheetModal meter={datasheetMeter} onClose={() => setDatasheetMeter(null)} />
    </>
  );
}
