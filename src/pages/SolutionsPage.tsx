import React from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SOLUTION_SEGMENTS, type SolutionSegment } from '../data/content';
import { RailSection, SectionKicker } from '../components/BrandMark';

const SEGMENT_IMAGES: Record<SolutionSegment['id'], { src: string; alt: string }> = {
  landlords: {
    src: '/images/editorial/lagos-apartments-stitch.jpg',
    alt: 'Multi-tenant residential building in Lagos',
  },
  tenants: {
    src: '/images/meters/4g/em114070-angle.jpg',
    alt: 'FairShare EM114070 individual apartment sub-meter',
  },
  installers: {
    src: '/images/editorial/din-rail-distribution-macro.jpg',
    alt: 'Standard 35mm DIN-rail electrical distribution installation',
  },
  financing: {
    src: '/images/meters/wifi/em114084-angle.jpg',
    alt: 'FairShare smart sub-meter financing',
  },
};

export function SolutionsPage() {
  const { segment } = useParams<{ segment?: string }>();
  const navigate = useNavigate();

  const activeSegment = SOLUTION_SEGMENTS.find((s) => s.id === segment);
  if (!activeSegment) {
    return <Navigate to="/solutions/landlords" replace />;
  }
  const img = SEGMENT_IMAGES[activeSegment.id];

  return (
    <>
      {/* SIMPLE HERO + AUDIENCE TABS */}
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-16">
        <div className="flex flex-col gap-5 max-w-4xl">
          <SectionKicker scan>SOLUTIONS</SectionKicker>
          <h1 className="t-display text-white">
            {activeSegment.id === 'landlords' && 'Electricity management for landlords.'}
            {activeSegment.id === 'tenants' && 'Electricity monitoring for tenants.'}
            {activeSegment.id === 'installers' && 'Smart sub-meter installation for electrical installers.'}
            {activeSegment.id === 'financing' && 'Flexible smart meter financing for tenants.'}
          </h1>
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2" role="tablist" aria-label="Solutions">
            {SOLUTION_SEGMENTS.map((seg) => {
              const active = seg.id === activeSegment.id;
              return (
                <button
                  key={seg.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => navigate(`/solutions/${seg.id}`)}
                  className={`px-3.5 sm:px-4 py-2.5 font-mono text-xs uppercase tracking-[0.07em] border shrink-0 transition-colors ${
                    active
                      ? 'bg-white text-void border-white font-semibold'
                      : 'bg-band text-muted border-line hover:text-heading hover:border-white/35'
                  }`}
                >
                  {seg.title}
                </button>
              );
            })}
          </div>
        </div>
      </RailSection>

      {/* CLEAN EDITORIAL CONTENT */}
      <RailSection bg="bg-ink" innerClassName="py-12 md:py-20">
        <div className="flex flex-col gap-12 md:gap-16 animate-spec-in" key={activeSegment.id}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <SectionKicker>{activeSegment.kicker}</SectionKicker>
              <h2 className="t-h2 text-white">{activeSegment.headline}</h2>
              <p className="text-base md:text-lg text-muted leading-relaxed">
                {activeSegment.summary}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/contact" className="btn-terra">
                  <span>{activeSegment.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/products" className="btn-terra-ghost">
                  <span>View Meters</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-line bg-void aspect-[4/3] overflow-hidden flex items-center justify-center">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full ${
                    activeSegment.id === 'tenants' || activeSegment.id === 'financing'
                      ? 'object-contain p-8'
                      : 'object-cover'
                  }`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-line divide-y sm:divide-y-0 sm:divide-x divide-line bg-band">
            {activeSegment.benefits.map((b, idx) => (
              <article key={b.title} className="p-6 md:p-7 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="t-meta text-signal">0{idx + 1}</span>
                  <Check className="w-4 h-4 text-telemetry" />
                </div>
                <h3 className="text-lg font-medium text-white">{b.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{b.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </RailSection>
    </>
  );
}
