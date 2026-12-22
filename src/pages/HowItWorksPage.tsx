import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { RailSection, SectionKicker } from '../components/BrandMark';
import { SystemTopologyDiagram } from '../components/SystemTopologyDiagram';

export function HowItWorksPage() {
  return (
    <>
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-16">
        <div className="flex flex-col gap-5 max-w-3xl">
          <SectionKicker scan>HOW IT WORKS</SectionKicker>
          <h1 className="t-display text-white">
            Simple from installation to top-up.
          </h1>
          <p className="text-base md:text-xl text-muted leading-relaxed">
            FairShare connects beside your existing main meter so every apartment is measured and managed cleanly.
          </p>
        </div>
      </RailSection>

      {/* CLEAN FLOW DIAGRAM */}
      <RailSection bg="bg-ink" innerClassName="py-12 md:py-20">
        <div className="flex flex-col gap-8">
          <SectionKicker>SYSTEM FLOW</SectionKicker>
          <SystemTopologyDiagram />
        </div>
      </RailSection>

      {/* FOUR CLEAN LIFECYCLE STEPS */}
      <RailSection bg="bg-story" innerClassName="py-14 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="border border-line bg-void overflow-hidden">
              <img
                src="/images/editorial/fairshare-din-panel-4g.jpg"
                alt="Four FairShare EM114070 4G LTE smart sub-meters lined up on a distribution rail"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            <SectionKicker>ONBOARDING STEPS</SectionKicker>
            <h2 className="t-h2 text-heading">Up and running in one visit.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { step: '01', title: 'Site Survey', desc: 'We confirm your apartment count and common-area needs.' },
                { step: '02', title: 'Clean Installation', desc: 'Pre-configured meters fit neatly onto your distribution rail.' },
                { step: '03', title: 'Account Setup', desc: 'Each tenant receives private login details straight via SMS.' },
                { step: '04', title: 'Instant Top-Ups', desc: 'Buy electricity in the app and units load automatically.' },
              ].map((s) => (
                <div key={s.step} className="border-t border-line pt-4 flex flex-col gap-1.5">
                  <span className="t-meta text-signal">{s.step}</span>
                  <h3 className="text-lg font-medium text-white">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link to="/contact" className="btn-terra">
                <span>Book a Building Survey</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </RailSection>
    </>
  );
}
