import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/content';
import { FairShareMark, JunctionNodes, SectionKicker } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Products', to: '/products' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
];

const MENU_CHAPTERS = [
  { code: '01', label: 'EM114070 4G LTE', to: '/products/em114070', tag: '4G SMART METER' },
  { code: '02', label: 'EM114084-01 WIFI', to: '/products/em114084-01', tag: 'WIFI SMART METER' },
  { code: '03', label: 'PRODUCTS', to: '/products', tag: 'METERS & DATASHEETS' },
  { code: '04', label: 'SOLUTIONS', to: '/solutions', tag: 'LANDLORDS & TENANTS' },
  { code: '05', label: 'HOW IT WORKS', to: '/how-it-works', tag: 'SIMPLE FOUR-STEP FLOW' },
  { code: '06', label: 'ABOUT', to: '/about', tag: 'OUR MISSION' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-ink text-heading">
      {/* FLOATING ARCHITECTURAL NAVBAR */}
      <header className="fixed top-3 md:top-5 inset-x-0 z-40 flex justify-center px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto relative max-w-[calc(100vw-24px)] flex items-center justify-between gap-1 sm:gap-2 md:gap-4 border transition-all duration-300 ease-terra ${
            scrolled
              ? 'bg-ink/90 border-white/20 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'bg-void/75 border-white/15 backdrop-blur-md'
          }`}
        >
          <span aria-hidden="true" className="pointer-events-none absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-t border-l border-white/30" />
          <span aria-hidden="true" className="pointer-events-none absolute -top-1.5 -right-1.5 w-2.5 h-2.5 border-t border-r border-white/30" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 border-b border-l border-white/30" />
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 border-b border-r border-white/30" />

          <Link
            to="/"
            className="flex items-center gap-2.5 pl-3.5 pr-3 py-2.5 text-heading hover:text-white transition-colors"
          >
            <FairShareMark className="w-6 h-6 shrink-0" />
            <span className="font-sans text-[15px] font-medium tracking-[-0.02em] whitespace-nowrap">
              FairShare
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center border-l border-line pl-2">
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    active ? 'text-signal' : 'text-muted hover:text-heading'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center border-l border-line">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-heading hover:bg-white/10 transition-colors"
            >
              <span>Get Started</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-signal" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-2 px-4 py-2.5 border-l border-line bg-white/[0.03] hover:bg-white/10 text-heading font-mono text-[11px] uppercase tracking-[0.1em] transition-colors"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* FULLSCREEN CHAPTER MENU OVERLAY */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-void flex flex-col justify-between overflow-y-auto animate-spec-in"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="rail-inner border-b border-line px-5 md:px-10 lg:px-14 h-20 flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 text-heading"
            >
              <FairShareMark className="w-7 h-7" />
              <span className="font-sans text-lg font-medium tracking-[-0.02em]">FairShare</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/25 bg-surface hover:bg-white/10 font-mono text-xs uppercase tracking-[0.1em] text-heading"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>

          <div className="rail-inner flex-1 px-5 md:px-10 lg:px-14 py-6 flex flex-col justify-center">
            <div className="divide-y divide-line border-y border-line">
              {MENU_CHAPTERS.map((ch) => (
                <Link
                  key={ch.to}
                  to={ch.to}
                  onClick={() => setMenuOpen(false)}
                  className="group py-3 md:py-3.5 flex flex-col md:flex-row md:items-baseline justify-between gap-1.5 hover:bg-white/[0.03] px-2 -mx-2 transition-colors"
                >
                  <div className="flex items-baseline gap-4 md:gap-7">
                    <span className="t-meta text-signal/85">{ch.code}</span>
                    <span className="font-sans font-medium text-[clamp(28px,4.4vw,66px)] leading-[0.98] tracking-[-0.04em] text-heading/90 group-hover:text-white group-hover:translate-x-2 transition-all duration-300 ease-terra">
                      {ch.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 pl-9 md:pl-0">
                    <span className="t-meta text-muted group-hover:text-heading transition-colors">
                      {ch.tag}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-signal transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-6 t-meta text-muted">
                <Link to="/faq" onClick={() => setMenuOpen(false)} className="hover:text-heading">
                  FAQ
                </Link>
                <Link to="/solutions/landlords" onClick={() => setMenuOpen(false)} className="hover:text-heading">
                  Landlords
                </Link>
                <Link to="/solutions/tenants" onClick={() => setMenuOpen(false)} className="hover:text-heading">
                  Tenants
                </Link>
                <Link to="/solutions/installers" onClick={() => setMenuOpen(false)} className="hover:text-heading">
                  Installers
                </Link>
              </div>
              <Link to="/contact" onClick={() => setMenuOpen(false)} className="btn-terra">
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="rail-inner border-t border-line px-5 md:px-10 lg:px-14 py-4 flex flex-wrap items-center justify-between gap-4 t-meta text-muted">
            <span>{COMPANY_INFO.phoneDisplay}</span>
            <span>{COMPANY_INFO.email}</span>
          </div>
        </div>
      )}

      {/* MAIN PAGE CONTENT */}
      <main className="flex-1">{children}</main>

      {/* MINIMAL CLOSING CTA BANNER */}
      {location.pathname !== '/contact' && (
        <section className="rail-frame bg-void border-b border-line relative overflow-hidden">
          <img
            src="/images/editorial/din-rail-distribution-macro.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-45 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/85 to-void/35 pointer-events-none" />
          <div className="rail-inner relative z-10 px-4 sm:px-7 md:px-10 lg:px-14 py-14 sm:py-16 md:py-24">
            <JunctionNodes position="top" />
            <div className="max-w-xl flex flex-col gap-5">
              <SectionKicker>GET STARTED</SectionKicker>
              <h2 className="t-closing text-heading">Let’s make electricity fair.</h2>
              <p className="text-[15px] md:text-lg text-heading/75 leading-relaxed">
                Bring clear, smart sub-metering to your property.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link to="/contact" className="btn-terra">
                  <span>Get Started</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/products" className="btn-terra-ghost">
                  <span>View Meters</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MINIMAL ARCHITECTURAL FOOTER */}
      <footer className="rail-frame bg-ink">
        <div className="rail-inner px-4 sm:px-7 md:px-10 lg:px-14 pt-12 md:pt-16 pb-20 md:pb-24">
          <JunctionNodes position="top" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 pb-16 border-b border-line">
            <div className="flex flex-col gap-3">
              <span className="t-meta text-muted-2">Meters</span>
              <Link to="/products/em114070" className="text-sm text-heading/85 hover:text-white transition-colors">
                EM114070 (4G LTE)
              </Link>
              <Link to="/products/em114084-01" className="text-sm text-heading/85 hover:text-white transition-colors">
                EM114084-01 (WiFi)
              </Link>
              <Link to="/products" className="text-sm text-heading/85 hover:text-white transition-colors">
                All Products
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="t-meta text-muted-2">Solutions</span>
              <Link to="/solutions/landlords" className="text-sm text-heading/85 hover:text-white transition-colors">
                Landlords
              </Link>
              <Link to="/solutions/tenants" className="text-sm text-heading/85 hover:text-white transition-colors">
                Tenants
              </Link>
              <Link to="/solutions/installers" className="text-sm text-heading/85 hover:text-white transition-colors">
                Installers
              </Link>
              <Link to="/solutions/financing" className="text-sm text-heading/85 hover:text-white transition-colors">
                Meter Financing
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="t-meta text-muted-2">Company</span>
              <Link to="/how-it-works" className="text-sm text-heading/85 hover:text-white transition-colors">
                How It Works
              </Link>
              <Link to="/about" className="text-sm text-heading/85 hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/faq" className="text-sm text-heading/85 hover:text-white transition-colors">
                FAQ
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              <span className="t-meta text-muted-2">Contact</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-mono text-xs text-heading/90 hover:text-white transition-colors"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-mono text-xs text-heading/90 hover:text-white transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
              <span className="text-xs text-muted">{COMPANY_INFO.domain}</span>
            </div>

            <div className="flex flex-col gap-3">
              <span className="t-meta text-muted-2">Location</span>
              <span className="text-sm text-heading/85">{COMPANY_INFO.location}</span>
            </div>
          </div>

          <div className="py-10 md:py-14 flex items-center gap-4 md:gap-8 overflow-hidden select-none">
            <FairShareMark className="w-12 h-12 sm:w-20 sm:h-20 md:w-28 md:h-28 shrink-0" />
            <span className="font-sans font-semibold text-[clamp(44px,11.2vw,172px)] leading-[0.86] tracking-[-0.045em] text-heading">
              FairShare
            </span>
          </div>

          <div className="pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 t-meta text-muted-2">
            <span>© 2026 FAIRSHARE ENERGY TECHNOLOGY</span>
            <span>{COMPANY_INFO.location.toUpperCase()} · ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Trigger */}
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with FairShare on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 bg-surface/95 hover:bg-white hover:text-void text-heading border border-white/25 px-3.5 py-2.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all duration-200"
      >
        <span className="w-2 h-2 rounded-full bg-telemetry shrink-0" />
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em]">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
