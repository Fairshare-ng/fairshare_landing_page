import React from 'react';
import { Cpu, ShieldCheck, Smartphone, Wifi, Zap } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    icon: Zap,
    title: 'Main DisCo Meter',
    desc: 'Your building keeps its existing utility connection.',
  },
  {
    num: '02',
    icon: Cpu,
    title: 'Distribution Board',
    desc: 'Each flat’s power line separates cleanly.',
  },
  {
    num: '03',
    icon: Wifi,
    title: 'FairShare Sub-Meters',
    desc: 'Individual 4G or WiFi meters measure each flat.',
  },
  {
    num: '04',
    icon: ShieldCheck,
    title: 'Cloud & Direct Split',
    desc: 'Payments split straight to the building’s bank account.',
  },
  {
    num: '05',
    icon: Smartphone,
    title: 'Mobile App',
    desc: 'Tenants top up instantly; landlords monitor usage.',
  },
];

export function SystemTopologyDiagram() {
  return (
    <div className="border border-line bg-band p-6 md:p-8 dot-matrix-bg">
      <div className="hidden lg:block mb-6">
        <svg viewBox="0 0 1120 60" className="w-full h-14 overflow-visible" aria-hidden="true">
          <line x1="90" y1="30" x2="1030" y2="30" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <line
            x1="90"
            y1="30"
            x2="1030"
            y2="30"
            stroke="#feffb3"
            strokeWidth="2"
            className="animate-pulse-flow"
          />
          {[90, 325, 560, 795, 1030].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={30}
                r={15}
                fill={i === 2 ? '#feffb3' : '#121212'}
                stroke={i === 2 ? '#feffb3' : 'rgba(255,255,255,0.35)'}
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={34}
                textAnchor="middle"
                fill={i === 2 ? '#000000' : '#f4f4f4'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                0{i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {STEPS.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.num} className="border border-line bg-ink p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="t-meta text-signal">{s.num}</span>
                <Icon className="w-4 h-4 text-muted" />
              </div>
              <h3 className="text-base font-medium text-white">{s.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
