import React, { useState } from 'react';
import {
  Bell,
  Building2,
  Home,
  Receipt,
  ShieldCheck,
  TrendingUp,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import { FairShareMark } from './BrandMark';

/**
 * Renders a razor-sharp 300x592 iPhone bezel scaled smoothly to fit the ENTIRE
 * app showcase inside a single screen on mobile, tablet, and desktop — with
 * exact outer wrapper dimensions so there is zero empty dead space or overlap.
 */
function ScaledPhoneFrame({
  label,
  sublabel,
  hideHeaderOnMobile = false,
  children,
}: {
  label: string;
  sublabel: string;
  hideHeaderOnMobile?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div
        className={`${
          hideHeaderOnMobile ? 'hidden md:flex' : 'flex'
        } w-[222px] sm:w-[228px] lg:w-[234px] items-center justify-between px-0.5`}
      >
        <span className="t-meta text-signal text-[10px]">{label}</span>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-muted">
          {sublabel}
        </span>
      </div>

      {/* Exact scaled footprint:
          Mobile:  300*0.74 = 222px, 592*0.74 = 438px
          sm/md:   300*0.76 = 228px, 592*0.76 = 450px
          lg+:     300*0.78 = 234px, 592*0.78 = 462px */}
      <div className="relative w-[222px] h-[438px] sm:w-[228px] sm:h-[450px] lg:w-[234px] lg:h-[462px] shrink-0">
        <div className="w-[300px] h-[592px] origin-top-left scale-[0.74] sm:scale-[0.76] lg:scale-[0.78]">
          {children}
        </div>
      </div>
    </div>
  );
}

function LandlordPhone({ hideHeaderOnMobile = false }: { hideHeaderOnMobile?: boolean }) {
  return (
    <ScaledPhoneFrame
      label="LANDLORD VIEW"
      sublabel="BUILDING & PAYOUTS"
      hideHeaderOnMobile={hideHeaderOnMobile}
    >
      <div className="w-full h-full flex flex-col rounded-[32px] p-2 bg-[#1a1a1d] border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
        <div className="w-full flex-1 rounded-[25px] bg-app-bg text-app-ink font-app-body overflow-hidden flex flex-col">
          {/* Status Bar */}
          <div className="px-5 pt-2 pb-1 flex items-center justify-between text-[10px] font-mono text-app-ink/75 shrink-0">
            <span>14:05</span>
            <span className="w-16 h-3.5 rounded-full bg-app-ink" />
            <span>4G 94%</span>
          </div>

          <div className="px-3 flex flex-col gap-1.5 flex-1">
            {/* AppHeader */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-md overflow-hidden bg-app-ink shrink-0">
                  <FairShareMark className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[9.5px] text-app-muted truncate">Oakridge Court</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-[#ECECEF] text-app-ink text-[8px] font-semibold uppercase shrink-0">
                      Landlord
                    </span>
                  </div>
                  <p className="font-app-display text-[13px] font-semibold text-app-ink leading-tight truncate">
                    Babatunde Adeyemi
                  </p>
                </div>
              </div>
              <div className="w-7 h-7 rounded-full bg-app-surface border border-app-border/70 flex items-center justify-center shrink-0">
                <Bell className="w-3.5 h-3.5 text-app-ink" />
              </div>
            </div>

            {/* Context Pill Tabs */}
            <div className="flex items-center gap-1 overflow-hidden">
              <span className="px-2.5 py-0.5 rounded-full bg-app-ink text-white text-[9px] font-semibold shrink-0">
                Building (8)
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-app-surface text-app-muted border border-app-border/70 text-[9px] font-semibold shrink-0">
                My Unit (1A)
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-app-surface text-app-muted border border-app-border/70 text-[9px] font-semibold shrink-0">
                Payouts
              </span>
            </div>

            {/* Building Summary Hero Card */}
            <div className="bg-app-surface rounded-xl p-2.5 border border-app-border/50 shadow-sm flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-semibold text-app-muted">
                  Building consumption (30d)
                </span>
                <span className="px-1.5 py-0.5 rounded-full bg-app-success-bg text-app-success-ink text-[8px] font-semibold tabular-nums">
                  8/8 online
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-app-display text-[24px] font-bold leading-none text-app-ink tabular-nums">
                  1,248.4
                </span>
                <span className="font-app-display text-[11px] font-semibold text-app-muted">
                  kWh
                </span>
              </div>
              <p className="text-[9px] text-app-muted truncate">
                Read-only oversight · No remote cut-off
              </p>
              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                <div className="py-1.5 rounded-full bg-app-ink text-white text-[9px] font-semibold text-center">
                  Invite unit
                </div>
                <div className="py-1.5 rounded-full bg-app-low text-app-ink border border-app-border/60 text-[9px] font-semibold text-center">
                  View payouts
                </div>
              </div>
            </div>

            {/* Landlord Own Unit Quick Card */}
            <div className="bg-app-surface rounded-xl px-2.5 py-2 border border-app-border/50 shadow-sm flex items-center justify-between gap-2">
              <div>
                <span className="text-[8.5px] font-semibold text-app-muted block">
                  My unit · Flat 1A
                </span>
                <span className="font-app-display text-[13.5px] font-bold text-app-ink tabular-nums">
                  62.4 kWh
                </span>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-app-ink text-white text-[9px] font-semibold">
                <Zap className="w-3 h-3 fill-current" />
                <span>Buy power</span>
              </div>
            </div>

            {/* Unit Meters Grid */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="font-app-display text-[10.5px] font-semibold text-app-ink">
                  Unit meters (read-only)
                </span>
                <span className="font-mono text-[8.5px] text-app-muted">8 total</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { unit: 'Flat 1B', kwh: '31.2 kWh', name: 'Amaka N.', state: 'Online' },
                  { unit: 'Flat 2A', kwh: '8.4 kWh', name: 'Tunde K.', state: 'Low' },
                  { unit: 'Flat 2B', kwh: '48.6 kWh', name: 'Chidi O.', state: 'Online' },
                  { unit: 'Common', kwh: '24.1 kWh', name: 'Corridor', state: 'Online' },
                ].map((u) => (
                  <div
                    key={u.unit}
                    className="bg-app-surface rounded-xl p-1.5 px-2 border border-app-border/50 shadow-sm flex flex-col gap-0.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[9px] font-semibold text-app-ink truncate">
                        {u.unit}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[7.5px] font-semibold shrink-0 ${
                          u.state === 'Low'
                            ? 'bg-app-warning-bg text-app-warning-ink'
                            : 'bg-app-success-bg text-app-success-ink'
                        }`}
                      >
                        {u.state}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-app-ink tabular-nums">
                      {u.kwh}
                    </span>
                    <span className="text-[8px] text-app-muted truncate">{u.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Payee Dark Settlement Card */}
            <div className="bg-app-ink text-white rounded-xl px-2.5 py-2 flex flex-col gap-0.5">
              <div className="flex items-center justify-between">
                <span className="text-[8.5px] font-semibold text-zinc-400">
                  Verified payee settlement
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-white shrink-0" />
              </div>
              <span className="font-app-display text-[14px] font-bold tabular-nums leading-tight">
                ₦248,600 settled
              </span>
              <span className="text-[8px] text-zinc-400 truncate">
                GTBank •••• 4821 · Auto-split payouts
              </span>
            </div>
          </div>

          {/* Floating Bottom Dock in normal flex flow */}
          <div className="mt-auto pt-2 pb-2.5 px-3 flex justify-center shrink-0">
            <div className="bg-app-surface border border-app-border/70 shadow-md rounded-full px-1.5 py-1 flex items-center gap-1">
              <span className="h-6 px-2.5 rounded-full bg-app-ink text-white flex items-center gap-1 text-[9px] font-semibold">
                <Home className="w-3 h-3" />
                <span>Home</span>
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <Building2 className="w-3.5 h-3.5" />
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <Wallet className="w-3.5 h-3.5" />
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <User className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </ScaledPhoneFrame>
  );
}

function TenantPhone({ hideHeaderOnMobile = false }: { hideHeaderOnMobile?: boolean }) {
  return (
    <ScaledPhoneFrame
      label="TENANT VIEW"
      sublabel="BALANCE & TOP-UPS"
      hideHeaderOnMobile={hideHeaderOnMobile}
    >
      <div className="w-full h-full flex flex-col rounded-[32px] p-2 bg-[#1a1a1d] border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
        <div className="w-full flex-1 rounded-[25px] bg-app-bg text-app-ink font-app-body overflow-hidden flex flex-col">
          {/* Status Bar */}
          <div className="px-5 pt-2 pb-1 flex items-center justify-between text-[10px] font-mono text-app-ink/75 shrink-0">
            <span>14:05</span>
            <span className="w-16 h-3.5 rounded-full bg-app-ink" />
            <span>4G 94%</span>
          </div>

          <div className="px-3 flex flex-col gap-2 flex-1">
            {/* AppHeader */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-md overflow-hidden bg-app-ink shrink-0">
                  <FairShareMark className="w-full h-full" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-[9.5px] text-app-muted truncate">Oakridge · Flat 2B</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-[#ECECEF] text-app-ink text-[8px] font-semibold uppercase shrink-0">
                      Resident
                    </span>
                  </div>
                  <p className="font-app-display text-[13px] font-semibold text-app-ink leading-tight truncate">
                    Chidi Okafor
                  </p>
                </div>
              </div>
              <div className="relative w-7 h-7 rounded-full bg-app-surface border border-app-border/70 flex items-center justify-center shrink-0">
                <Bell className="w-3.5 h-3.5 text-app-ink" />
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#EA580C] text-white font-mono text-[8px] flex items-center justify-center">
                  1
                </span>
              </div>
            </div>

            {/* Context Pill Tabs */}
            <div className="flex items-center gap-1 overflow-hidden">
              <span className="px-2.5 py-0.5 rounded-full bg-app-ink text-white text-[9px] font-semibold shrink-0">
                Flat 2B
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-app-surface text-app-muted border border-app-border/70 text-[9px] font-semibold shrink-0">
                Common Area
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-app-surface text-app-muted border border-app-border/70 text-[9px] font-semibold shrink-0">
                Financing
              </span>
            </div>

            {/* Hero Balance & Primary Recharge Card */}
            <div className="bg-app-surface rounded-xl p-3 border border-app-border/50 shadow-sm flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] font-semibold text-app-muted">
                  Available electricity
                </span>
                <span className="px-2 py-0.5 rounded-full bg-app-low text-[8.5px] font-semibold text-app-ink">
                  Est. ~7 days
                </span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-app-display text-[27px] font-bold leading-none text-app-ink tabular-nums">
                  48.6
                </span>
                <span className="font-app-display text-[12px] font-semibold text-app-muted">
                  kWh
                </span>
              </div>
              <div className="flex items-center justify-between text-[9px] text-app-muted tabular-nums">
                <span>Avg 6.8 kWh/day · 5.4 today</span>
                <span className="font-semibold text-app-ink underline">Receipts</span>
              </div>
              <div className="w-full py-1.5 rounded-full bg-app-ink text-white text-[10px] font-semibold flex items-center justify-center gap-1">
                <Zap className="w-3 h-3 fill-current" />
                <span>Buy power</span>
              </div>
            </div>

            {/* 2x2 Bento Metric Grid */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="bg-app-surface rounded-xl p-2 border border-app-border/50 shadow-sm flex flex-col gap-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-semibold text-app-muted">Live Meter</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-app-success-bg text-app-success-ink text-[7.5px] font-semibold">
                    Online
                  </span>
                </div>
                <div>
                  <p className="font-app-display text-[10.5px] font-semibold text-app-ink">EM114070</p>
                  <p className="font-mono text-[8px] text-app-muted tabular-nums">231V · 4.2A · 4G</p>
                </div>
              </div>

              <div className="bg-app-surface rounded-xl p-2 border border-app-border/50 shadow-sm flex flex-col gap-0.5">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-semibold text-app-muted">This month</span>
                  <TrendingUp className="w-3 h-3 text-app-muted" />
                </div>
                <div>
                  <p className="font-app-display text-[10.5px] font-semibold text-app-ink tabular-nums">
                    142.8 kWh
                  </p>
                  <p className="font-mono text-[8px] text-app-muted tabular-nums">₦210 · ₦29,988</p>
                </div>
              </div>

              <div className="bg-app-surface rounded-xl p-2 border border-app-border/50 shadow-sm flex flex-col gap-0.5">
                <span className="text-[8.5px] font-semibold text-app-muted">Common area</span>
                <div>
                  <p className="font-app-display text-[10.5px] font-semibold text-app-ink tabular-nums">
                    ₦1,449
                  </p>
                  <p className="text-[8px] text-app-muted">Equal 1/8 · 55.2 kWh</p>
                </div>
              </div>

              <div className="bg-app-surface rounded-xl p-2 border border-app-border/50 shadow-sm flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-[8.5px] font-semibold text-app-muted">Ownership</span>
                  <span className="font-mono text-[8px] font-semibold text-app-ink">64%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-app-mid overflow-hidden">
                  <div className="h-full w-[64%] bg-app-ink rounded-full" />
                </div>
                <span className="text-[8px] text-app-muted tabular-nums">₦27,000 left</span>
              </div>
            </div>

            {/* 7-Day Usage Mini Card */}
            <div className="bg-app-surface rounded-xl p-2.5 border border-app-border/50 shadow-sm flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold text-app-muted">7-day usage</span>
                <span className="font-mono text-[8.5px] font-semibold text-app-ink">53.4 kWh</span>
              </div>
              <div className="grid grid-cols-7 gap-1 items-end h-8">
                {[62, 74, 68, 88, 70, 100, 56].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: `${h}%` }}
                    className={`w-full rounded-t-sm ${i === 6 ? 'bg-app-ink' : 'bg-[#E4E4E8]'}`}
                  />
                ))}
              </div>
            </div>

            {/* Verified Payee Transparency Card */}
            <div className="bg-app-surface rounded-xl px-2.5 py-2 border border-app-border/50 shadow-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-app-success-bg text-app-success-ink flex items-center justify-center shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[9px] font-semibold text-app-ink truncate">
                  Verified payee · Babatunde Adeyemi
                </p>
                <p className="text-[8px] text-app-muted truncate">
                  GTBank •••• 4821 · Auto-split at payment
                </p>
              </div>
            </div>
          </div>

          {/* Floating Bottom Dock in normal flex flow */}
          <div className="mt-auto pt-2 pb-2.5 px-3 flex justify-center shrink-0">
            <div className="bg-app-surface border border-app-border/70 shadow-md rounded-full px-1.5 py-1 flex items-center gap-1">
              <span className="h-6 px-2.5 rounded-full bg-app-ink text-white flex items-center gap-1 text-[9px] font-semibold">
                <Home className="w-3 h-3" />
                <span>Home</span>
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <Zap className="w-3.5 h-3.5" />
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <Receipt className="w-3.5 h-3.5" />
              </span>
              <span className="w-6 h-6 rounded-full flex items-center justify-center text-app-muted">
                <User className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </ScaledPhoneFrame>
  );
}

/**
 * Single-screen dual-phone showcase:
 * - Desktop & Tablet (md+): BOTH complete phones sit tightly paired side-by-side so the
 *   entire section (heading + both phones + caption) fits cleanly inside ONE screen.
 * - Mobile (<md): Segmented toggle shows one crisp full phone + caption cleanly inside ONE screen.
 */
export function AppPreviewSection() {
  const [mobileRole, setMobileRole] = useState<'landlord' | 'tenant'>('landlord');

  return (
    <div className="border border-line bg-band dot-matrix-bg">
      {/* Mobile-only clean segmented switch (<768px) */}
      <div className="md:hidden px-4 pt-3.5 pb-0.5 flex justify-center">
        <div
          className="inline-flex border border-line bg-ink p-1"
          role="tablist"
          aria-label="Mobile app role preview"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileRole === 'landlord'}
            onClick={() => setMobileRole('landlord')}
            className={`px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors ${
              mobileRole === 'landlord' ? 'bg-white text-void font-semibold' : 'text-muted'
            }`}
          >
            Landlord View
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileRole === 'tenant'}
            onClick={() => setMobileRole('tenant')}
            className={`px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors ${
              mobileRole === 'tenant' ? 'bg-white text-void font-semibold' : 'text-muted'
            }`}
          >
            Tenant View
          </button>
        </div>
      </div>

      {/* Unified Phone Stage */}
      <div className="px-4 py-3.5 sm:px-6 md:px-8 md:py-5 lg:py-6">
        {/* Mobile (<md): Single crisp centered phone sized to fit 100% in one mobile screen */}
        <div className="flex justify-center md:hidden">
          {mobileRole === 'landlord' ? (
            <LandlordPhone hideHeaderOnMobile />
          ) : (
            <TenantPhone hideHeaderOnMobile />
          )}
        </div>

        {/* Tablet & Desktop (md+): BOTH full phones tightly paired side-by-side */}
        <div className="hidden md:flex items-center justify-center gap-8 lg:gap-12 xl:gap-14">
          <LandlordPhone />
          <TenantPhone />
        </div>
      </div>

      {/* Compact bottom strip (active role on mobile, both side-by-side on md+) */}
      <div className="border-t border-line bg-ink/80 px-4 sm:px-6 py-2.5 md:py-3 text-[11px] sm:text-xs text-muted">
        <p className="md:hidden text-center leading-snug">
          {mobileRole === 'landlord' ? (
            <>
              <strong className="text-heading font-medium">Landlords:</strong> Track per-flat usage, meter status, and direct bank payouts.
            </>
          ) : (
            <>
              <strong className="text-heading font-medium">Tenants:</strong> View live kWh balance, common-area share, and top up in seconds.
            </>
          )}
        </p>

        <div className="hidden md:grid md:grid-cols-2 gap-6 text-left">
          <p>
            <strong className="text-heading font-medium">Landlords:</strong> Track per-flat usage, online meter health, and direct bank payouts.
          </p>
          <p>
            <strong className="text-heading font-medium">Tenants:</strong> View live kWh balance, common-area share, and top up in seconds.
          </p>
        </div>
      </div>
    </div>
  );
}
