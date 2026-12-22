import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  Eye,
  FileText,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { formatMeterPrice, getMeterBySlug, METER_PRODUCTS } from '../data/products';
import { RailSection, SectionKicker } from '../components/BrandMark';
import { InteractiveMeterStage } from '../components/HardwareViewerModal';
import { DatasheetModal } from '../components/DatasheetModal';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const meter = getMeterBySlug(slug);
  const [datasheetOpen, setDatasheetOpen] = useState(false);
  const [openUseCase, setOpenUseCase] = useState<number>(0);

  if (!meter) {
    return <Navigate to="/products/em114070" replace />;
  }

  const sibling = METER_PRODUCTS.find((m) => m.slug !== meter.slug);

  return (
    <>
      {/* BREADCRUMB & MODEL SWITCHER BAR */}
      <RailSection bg="bg-void" innerClassName="pt-24 pb-5 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 t-meta text-muted">
            <Link to="/products" className="hover:text-heading transition-colors">
              PRODUCTS
            </Link>
            <span>/</span>
            <span>{meter.categoryLabel}</span>
            <span>/</span>
            <span className="text-signal">{meter.model}</span>
          </nav>

          {/* Terra /archer-style quick model switcher */}
          <div className="flex items-center gap-2">
            {METER_PRODUCTS.map((m) => {
              const active = m.slug === meter.slug;
              return (
                <Link
                  key={m.slug}
                  to={`/products/${m.slug}`}
                  className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] border transition-colors ${
                    active
                      ? 'bg-white text-void border-white font-semibold'
                      : 'bg-band text-muted border-line hover:text-heading hover:border-white/35'
                  }`}
                >
                  {m.shortTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </RailSection>

      {/* PRODUCT HERO: INTERACTIVE 3D/4-ANGLE VIEWER + KEY SPECS & PDF DATASHEET */}
      <RailSection bg="bg-ink" innerClassName="py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left: Interactive 3D Tilt & 4-Angle Hardware Inspector */}
          <div className="lg:col-span-7">
            <InteractiveMeterStage
              meter={meter}
              onOpenDatasheet={() => setDatasheetOpen(true)}
            />
          </div>

          {/* Right: Engineering Summary, Spec Highlights, PDF Datasheet Card & CTAs */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <SectionKicker scan>{meter.kicker}</SectionKicker>
              <h1 className="t-h2 text-white">
                FairShare <span className="whitespace-nowrap">{meter.model}</span>
              </h1>
              <p className="font-mono text-xl font-semibold text-signal">
                Meter price: {formatMeterPrice(meter.priceNaira)}
              </p>
              <p className="text-base text-heading/85 leading-relaxed">{meter.description}</p>
              <p className="text-sm text-muted leading-relaxed">{meter.secondaryDescription}</p>
            </div>

            {/* 6-cell Technical Highlight Matrix */}
            <div className="grid grid-cols-2 border border-line divide-x divide-y divide-line bg-band">
              {meter.highlightSpecs.map((spec) => (
                <div key={spec.label} className="p-4 flex flex-col gap-1">
                  <span className="text-[11px] text-muted">{spec.label}</span>
                  <span className="font-mono text-xs md:text-[13px] font-medium text-heading">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Official PDF Specification Sheet Card (Citiq PDF prominence, Terra finish) */}
            <div className="border border-white/20 bg-surface p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 border border-line bg-ink flex items-center justify-center text-signal shrink-0">
                    <FileText className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="t-meta text-signal block">OFFICIAL SPECIFICATION SHEET</span>
                    <h2 className="text-sm font-medium text-heading mt-0.5">
                      {meter.datasheet.title}
                    </h2>
                    <span className="font-mono text-[11px] text-muted">
                      PDF · {meter.datasheet.pages} pages · {meter.datasheet.revision}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={meter.datasheet.url}
                  download={meter.datasheet.filename}
                  className="btn-terra !py-3 !px-4 !text-xs flex-1 sm:flex-none"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDatasheetOpen(true)}
                  className="btn-terra-ghost !py-3 !px-4 !text-xs flex-1 sm:flex-none"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Datasheet</span>
                </button>
              </div>
            </div>

            {/* Primary Deployment CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <Link to={`/contact?meter=${meter.slug}`} className="btn-terra w-full sm:w-auto">
                <span>Request Deployment Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/how-it-works" className="btn-terra-ghost w-full sm:w-auto">
                <span>See Installation Flow</span>
              </Link>
            </div>
          </div>
        </div>
      </RailSection>

      {/* FULL TECHNICAL PARAMETERS MATRIX (VERBATIM FROM PDF DATASHEETS) */}
      <RailSection bg="bg-band" innerClassName="py-20 md:py-28">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <SectionKicker>COMPLETE TECHNICAL SPECIFICATIONS</SectionKicker>
              <h2 className="t-h2 text-heading">
                Verified {meter.model} engineering parameters.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setDatasheetOpen(true)}
              className="btn-terra-ghost self-start md:self-auto"
            >
              <FileText className="w-4 h-4 text-signal" />
              <span>Open Full {meter.datasheet.pages}-Page PDF</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {meter.specGroups.map((group) => (
              <div key={group.code} className="border border-line bg-ink flex flex-col">
                <div className="px-5 py-4 border-b border-line bg-surface flex items-center justify-between">
                  <span className="t-meta text-signal">{group.code}</span>
                  <span className="text-xs font-medium text-heading">{group.title}</span>
                </div>
                <dl className="divide-y divide-line flex-1">
                  {group.rows.map((row) => (
                    <div key={row.label} className="px-5 py-3.5 flex flex-col gap-1">
                      <dt className="text-xs text-muted">{row.label}</dt>
                      <dd className="font-mono text-xs md:text-[13px] text-heading">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </RailSection>

      {/* LCD PAGES, LED STATUS INDICATORS & WIRING TERMINAL MAP */}
      <RailSection bg="bg-story" innerClassName="py-20 md:py-28">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <SectionKicker>FIELD DIAGNOSTICS &amp; WIRING</SectionKicker>
            <h2 className="t-h2 text-heading">Display telemetry, LEDs &amp; terminal layout.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
            {/* LCD Display Pages */}
            <div className="md:col-span-2 lg:col-span-5 border border-line bg-ink">
              <div className="px-5 py-4 border-b border-line bg-surface flex items-center gap-2">
                <Layers className="w-4 h-4 text-signal" />
                <span className="t-meta text-heading">ON-METER LCD DISPLAY PAGES</span>
              </div>
              <div className="divide-y divide-line">
                {meter.lcdPages.map((p) => (
                  <div key={p.page} className="px-5 py-3 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-signal shrink-0">{p.page}</span>
                      <span className="text-heading truncate">{p.reading}</span>
                    </div>
                    <span className="font-mono text-muted shrink-0">{p.unit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* LED Indicator States */}
            <div className="md:col-span-1 lg:col-span-4 border border-line bg-ink">
              <div className="px-5 py-4 border-b border-line bg-surface flex items-center gap-2">
                <Zap className="w-4 h-4 text-signal" />
                <span className="t-meta text-heading">LED INDICATOR LOGIC</span>
              </div>
              <div className="divide-y divide-line">
                {meter.ledIndicators.map((led) => (
                  <div key={led.label} className="px-5 py-3.5 flex flex-col gap-1">
                    <span className="font-mono text-xs text-heading">{led.label}</span>
                    <span className="text-xs text-muted leading-relaxed">{led.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Wiring Terminals */}
            <div className="md:col-span-1 lg:col-span-3 border border-line bg-ink flex flex-col justify-between">
              <div>
                <div className="px-5 py-4 border-b border-line bg-surface flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-signal" />
                  <span className="t-meta text-heading">35MM DIN-RAIL WIRING</span>
                </div>
                <div className="divide-y divide-line">
                  {meter.wiringTerminals.map((t) => (
                    <div key={t.pin} className="px-5 py-3.5 flex flex-col gap-1">
                      <span className="font-mono text-xs text-signal">{t.pin}</span>
                      <span className="text-xs text-heading/90">{t.role}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 border-t border-line bg-surface/60">
                <p className="font-mono text-[11px] text-muted leading-relaxed">
                  Installed downstream of the building’s main DisCo meter by FairShare-certified electricians.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RailSection>

      {/* TERRA /archer-STYLE USE CASES HAIRLINE ACCORDION */}
      <RailSection bg="bg-ink" innerClassName="py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <SectionKicker>DEPLOYMENT USE CASES</SectionKicker>
            <h2 className="t-h2 text-heading">Where {meter.model} excels in the field.</h2>
            <p className="text-sm md:text-base text-muted leading-relaxed">
              {meter.idealFor}
            </p>
            <div className="pt-2">
              <Link to={`/contact?meter=${meter.slug}`} className="btn-terra">
                <span>Schedule Building Survey</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 border-t border-line">
            {meter.useCases.map((uc, idx) => {
              const open = openUseCase === idx;
              return (
                <div key={uc.title} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setOpenUseCase(open ? -1 : idx)}
                    aria-expanded={open}
                    className="w-full py-6 flex items-center justify-between gap-4 text-left group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="t-meta text-signal">0{idx + 1}</span>
                      <span className="t-h3 text-heading group-hover:text-white transition-colors">
                        {uc.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted shrink-0 transition-transform ${
                        open ? 'rotate-180 text-signal' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="pb-6 pl-9 pr-2 flex flex-col gap-4 animate-spec-in">
                      <p className="text-sm md:text-base text-heading/85 leading-relaxed">
                        {uc.summary}
                      </p>
                      <ul className="flex flex-col gap-2">
                        {uc.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-muted">
                            <span className="w-1.5 h-1.5 bg-signal mt-2 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </RailSection>

      {/* SIBLING HARDWARE CROSS-LINK */}
      {sibling && (
        <RailSection bg="bg-band" innerClassName="py-16">
          <div className="border border-line bg-ink p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 border border-line bg-void p-2 shrink-0">
                <img
                  src={sibling.cardImage}
                  alt={`${sibling.name} ${sibling.categoryLabel} smart electricity sub-meter`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="t-meta text-muted block">ALTERNATIVE HARDWARE MODEL</span>
                <h3 className="text-xl font-medium text-heading mt-1">{sibling.name}</h3>
                <p className="text-sm text-muted mt-0.5 max-w-xl">{sibling.tagline}</p>
                <p className="font-mono text-sm font-semibold text-signal mt-2">
                  Meter price: {formatMeterPrice(sibling.priceNaira)}
                </p>
              </div>
            </div>
            <Link to={`/products/${sibling.slug}`} className="btn-terra-ghost shrink-0">
              <span>Inspect {sibling.model}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </RailSection>
      )}

      <DatasheetModal meter={datasheetOpen ? meter : null} onClose={() => setDatasheetOpen(false)} />
    </>
  );
}
