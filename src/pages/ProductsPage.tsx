import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, ChevronDown, Download, Eye, FileText } from 'lucide-react';
import { formatMeterPrice, METER_PRODUCTS, type MeterProduct } from '../data/products';
import { RailSection, SectionKicker } from '../components/BrandMark';
import { DatasheetModal } from '../components/DatasheetModal';
import { HardwareViewerModal } from '../components/HardwareViewerModal';

type FilterId = 'all' | '4g-lte' | 'wifi';

const CARD_SUMMARIES: Record<MeterProduct['slug'], string> = {
  em114070:
    'Built-in 4G LTE smart sub-meter for multi-tenant apartment buildings—no building WiFi needed.',
  'em114084-01':
    'Slim 2-module WiFi smart sub-meter ideal for serviced flats and compact distribution boards.',
};

export function ProductsPage() {
  const [filter, setFilter] = useState<FilterId>('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [datasheetMeter, setDatasheetMeter] = useState<MeterProduct | null>(null);
  const [viewerMeter, setViewerMeter] = useState<MeterProduct | null>(null);

  const visibleMeters =
    filter === 'all'
      ? METER_PRODUCTS
      : METER_PRODUCTS.filter((m) => m.category === filter);

  return (
    <>
      {/* SIMPLE HERO */}
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-16">
        <div className="flex flex-col gap-5 max-w-3xl">
          <SectionKicker scan>OUR PRODUCTS</SectionKicker>
          <h1 className="t-display text-white">
            Smart hardware.
            <br />
            Fairer electricity.
          </h1>
          <p className="text-base md:text-xl text-muted max-w-xl leading-relaxed">
            Explore the two smart sub-meters we offer today, complete with downloadable specification sheets.
          </p>
        </div>
      </RailSection>

      {/* CLEAN FILTERABLE CATALOGUE */}
      <RailSection bg="bg-ink" innerClassName="py-12 md:py-20">
        <div className="flex flex-col gap-8 md:gap-10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-line pb-5" role="tablist" aria-label="Meter categories">
            {(
              [
                { id: 'all', label: 'All Meters (2)' },
                { id: '4g-lte', label: '4G LTE (1)' },
                { id: 'wifi', label: 'WiFi (1)' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] border transition-colors ${
                    active
                      ? 'bg-white text-void border-white font-semibold'
                      : 'bg-band text-muted border-line hover:text-heading hover:border-white/35'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {visibleMeters.map((meter) => {
              const isExpanded = expandedSlug === meter.slug;
              return (
                <article
                  key={meter.slug}
                  className="border border-line bg-band flex flex-col justify-between transition-colors hover:border-white/30"
                >
                  <div className="relative bg-void border-b border-line aspect-[16/11] flex items-center justify-center p-8 overflow-hidden group">
                    <span className="absolute top-4 left-4 bg-ink/90 border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-signal">
                      {meter.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewerMeter(meter)}
                      className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 hover:bg-white hover:text-void border border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-heading transition-colors"
                    >
                      <Box className="w-3.5 h-3.5" />
                      <span>Angles</span>
                    </button>
                    <img
                      src={meter.cardImage}
                      alt={`${meter.name} ${meter.categoryLabel} smart electricity sub-meter`}
                      loading="lazy"
                      decoding="async"
                      className="max-h-full max-w-full object-contain transition-transform duration-500 ease-terra group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6 md:p-8 flex flex-col gap-6 flex-1">
                    <div className="flex flex-col gap-2">
                      <h2 className="t-h3 text-white">
                        FairShare <span className="whitespace-nowrap">{meter.model}</span>
                      </h2>
                      <p className="text-sm md:text-base text-muted leading-relaxed">
                        {CARD_SUMMARIES[meter.slug]}
                      </p>
                      <p className="font-mono text-lg font-semibold text-signal">
                        Meter price: {formatMeterPrice(meter.priceNaira)}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 mt-auto">
                      {/* Citiq-style Expandable Specification Sheet Drawer */}
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isExpanded ? null : meter.slug)}
                        aria-expanded={isExpanded}
                        className="w-full px-4 py-3 border border-line bg-ink hover:border-white/35 flex items-center justify-between text-left transition-colors"
                      >
                        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-heading">
                          <FileText className="w-4 h-4 text-signal" />
                          <span>Specification Sheet (PDF)</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-muted transition-transform ${
                            isExpanded ? 'rotate-180 text-signal' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="border border-line bg-surface p-4 flex flex-wrap items-center gap-2.5 animate-spec-in">
                          <a
                            href={meter.datasheet.url}
                            download={meter.datasheet.filename}
                            className="btn-terra !py-2.5 !px-4 !text-xs"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setDatasheetMeter(meter)}
                            className="btn-terra-ghost !py-2.5 !px-4 !text-xs"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview Inline</span>
                          </button>
                        </div>
                      )}

                      <div className="pt-1">
                        <Link to={`/products/${meter.slug}`} className="btn-terra w-full sm:w-auto">
                          <span>View Full Specs</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </RailSection>

      <DatasheetModal meter={datasheetMeter} onClose={() => setDatasheetMeter(null)} />
      <HardwareViewerModal
        meter={viewerMeter}
        onClose={() => setViewerMeter(null)}
        onOpenDatasheet={(m) => setDatasheetMeter(m)}
      />
    </>
  );
}
