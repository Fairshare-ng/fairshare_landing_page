import React from 'react';

export function FairShareMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="112" fill="#0B0B0C" />
      <g fill="none" stroke="#FFFFFF" strokeLinecap="round">
        <circle cx="256" cy="256" r="152" strokeWidth="40" />
        <circle cx="256" cy="256" r="92" strokeWidth="40" />
      </g>
      <circle cx="256" cy="256" r="46" fill="#FFFFFF" />
    </svg>
  );
}

export function FairShareMarkLight({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <rect width="512" height="512" rx="112" fill="#FFFFFF" />
      <g fill="none" stroke="#070707" strokeLinecap="round">
        <circle cx="256" cy="256" r="152" strokeWidth="40" />
        <circle cx="256" cy="256" r="92" strokeWidth="40" />
      </g>
      <circle cx="256" cy="256" r="46" fill="#070707" />
    </svg>
  );
}

/**
 * Terra Industries signature tactical section kicker:
 * 6px pale signal-yellow square (#feffb3) + IBM Plex Mono uppercase label
 */
export function SectionKicker({
  children,
  scan = false,
  className = '',
}: {
  children: React.ReactNode;
  scan?: boolean;
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${scan ? 'scan-reveal pr-2' : ''} ${className}`}>
      <span className="w-[6px] h-[6px] bg-signal shrink-0" aria-hidden="true" />
      <span className="t-label text-heading/95">{children}</span>
    </div>
  );
}

/**
 * Terra Industries 7px × 7px hollow blueprint junction squares placed on hairline intersections
 */
export function JunctionNodes({ position = 'top' }: { position?: 'top' | 'bottom' | 'both' }) {
  return (
    <>
      {(position === 'top' || position === 'both') && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -left-[4px] w-[7px] h-[7px] border border-white/35 bg-ink z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[4px] -right-[4px] w-[7px] h-[7px] border border-white/35 bg-ink z-20"
          />
        </>
      )}
      {(position === 'bottom' || position === 'both') && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] -left-[4px] w-[7px] h-[7px] border border-white/35 bg-ink z-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4px] -right-[4px] w-[7px] h-[7px] border border-white/35 bg-ink z-20"
          />
        </>
      )}
    </>
  );
}

/**
 * Architectural Blueprint Rail Container (matches Terra's left/right vertical rails + horizontal divider + junction squares)
 */
export function RailSection({
  id,
  bg = 'bg-ink',
  borderBottom = true,
  children,
  className = '',
  innerClassName = '',
  noPadding = false,
}: {
  id?: string;
  bg?: string;
  borderBottom?: boolean;
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  noPadding?: boolean;
}) {
  return (
    <section
      id={id}
      className={`rail-frame ${bg} ${borderBottom ? 'border-b border-line' : ''} ${className}`}
    >
      <div className={`rail-inner ${noPadding ? '' : 'px-4 sm:px-7 md:px-10 lg:px-14'} ${innerClassName}`}>
        <JunctionNodes position="top" />
        {children}
      </div>
    </section>
  );
}
