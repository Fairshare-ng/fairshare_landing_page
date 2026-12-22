import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, FAQ_CATEGORIES } from '../data/content';
import { RailSection, SectionKicker } from '../components/BrandMark';

export function FaqPage() {
  const [activeCat, setActiveCat] = useState<string>(FAQ_CATEGORIES[0].id);
  const [openKey, setOpenKey] = useState<string | null>('general-0');

  const currentCat = FAQ_CATEGORIES.find((c) => c.id === activeCat) || FAQ_CATEGORIES[0];

  return (
    <>
      <RailSection bg="bg-void" innerClassName="pt-24 pb-12 sm:pt-28 md:pt-36 md:pb-16">
        <div className="flex flex-col gap-4 max-w-3xl">
          <SectionKicker scan>FAQ</SectionKicker>
          <h1 className="t-display text-white">Common questions.</h1>
          <p className="text-[15px] md:text-xl text-muted leading-relaxed">
            Straightforward answers about our meters, payments, and installation.
          </p>
        </div>
      </RailSection>

      <RailSection bg="bg-ink" innerClassName="py-12 md:py-20">
        {/* Mobile & Tablet (<lg): Horizontal scrollable category bar so answers appear immediately */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pb-6 mb-4 border-b border-line">
          {FAQ_CATEGORIES.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCat(cat.id);
                  setOpenKey(`${cat.id}-0`);
                }}
                className={`px-3.5 py-2 font-mono text-xs uppercase tracking-[0.06em] border shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-void border-white font-semibold'
                    : 'bg-band text-muted border-line'
                }`}
              >
                {cat.label} ({cat.items.length})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:flex lg:col-span-4 flex-col gap-6">
            <div className="border border-line bg-band divide-y divide-line">
              {FAQ_CATEGORIES.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCat(cat.id);
                      setOpenKey(`${cat.id}-0`);
                    }}
                    className={`w-full px-5 py-4 flex items-center justify-between text-left transition-colors ${
                      active
                        ? 'bg-white text-void font-semibold'
                        : 'text-heading/85 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="text-sm">{cat.label}</span>
                    <span className={`font-mono text-xs ${active ? 'text-void/70' : 'text-muted'}`}>
                      {cat.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="border border-line bg-band p-6 flex flex-col gap-4">
              <span className="t-meta text-signal">STILL HAVE QUESTIONS?</span>
              <div className="flex flex-col gap-2.5">
                <Link to="/contact" className="btn-terra w-full">
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-terra-ghost w-full"
                >
                  <MessageCircle className="w-4 h-4 text-telemetry" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Questions List */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="border-t border-line">
              {currentCat.items.map((item, i) => {
                const key = `${currentCat.id}-${i}`;
                const open = openKey === key;
                return (
                  <div key={key} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpenKey(open ? null : key)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                    >
                      <span className="text-base md:text-lg font-medium text-heading group-hover:text-white transition-colors">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted shrink-0 transition-transform ${
                          open ? 'rotate-180 text-signal' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="pb-5 pr-4 sm:pr-8 text-sm md:text-[15px] text-muted leading-relaxed animate-spec-in">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile/Tablet Direct Support Box */}
            <div className="lg:hidden border border-line bg-band p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="t-meta text-signal block">STILL HAVE QUESTIONS?</span>
                <p className="text-sm text-muted mt-1">Speak with our team directly.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <Link to="/contact" className="btn-terra">
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-terra-ghost"
                >
                  <MessageCircle className="w-4 h-4 text-telemetry" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </RailSection>
    </>
  );
}
