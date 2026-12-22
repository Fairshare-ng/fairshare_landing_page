import React, { useEffect, useRef, useState } from 'react';
import { Box, Download, Eye, RotateCw, X } from 'lucide-react';
import type { MeterProduct } from '../data/products';

/**
 * Interactive 3D Perspective Tilt + Multi-Angle Hardware Inspection Stage.
 * Used inline on Product Detail pages AND inside the Terra-inspired "VIEW IN 3D" modal.
 */
export function InteractiveMeterStage({
  meter,
  compact = false,
  onOpenDatasheet,
}: {
  meter: MeterProduct;
  compact?: boolean;
  onOpenDatasheet?: (meter: MeterProduct) => void;
}) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [autoOrbit, setAutoOrbit] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const currentAngle = meter.angles[angleIdx] || meter.angles[0];
  const isFront = currentAngle.id === 'front';

  useEffect(() => {
    setAngleIdx(0);
    setActiveHotspot(null);
  }, [meter.slug]);

  useEffect(() => {
    if (!autoOrbit) return;
    const iv = setInterval(() => {
      setAngleIdx((prev) => (prev + 1) % meter.angles.length);
    }, 2200);
    return () => clearInterval(iv);
  }, [autoOrbit, meter.angles.length]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 18, ry: nx * 24 });
  }

  function handlePointerLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <div className="flex flex-col border border-line bg-void">
      {/* Stage Canvas */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative w-full ${
          compact ? 'aspect-[4/3]' : 'aspect-[4/3] lg:aspect-[16/11]'
        } bg-void overflow-hidden flex items-center justify-center select-none cursor-grab active:cursor-grabbing`}
        style={{ perspective: '1100px' }}
      >
        {/* Subtle studio grid crosshairs */}
        <div className="pointer-events-none absolute inset-0 dot-matrix-bg opacity-35" />

        {/* Unified responsive top HUD bar (zero badge/button collision on narrow phones) */}
        <div className="absolute top-3 inset-x-3 sm:top-4 sm:inset-x-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-2 bg-void/85 border border-line px-2.5 py-1.5 min-w-0">
            <span className="w-1.5 h-1.5 bg-signal shrink-0" />
            <span className="t-meta text-heading/90 truncate">
              {meter.model} · {currentAngle.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setAutoOrbit((v) => !v)}
            className={`pointer-events-auto shrink-0 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] transition-colors ${
              autoOrbit
                ? 'bg-signal text-void border-signal'
                : 'bg-void/85 text-heading border-white/20 hover:border-white/50'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoOrbit ? 'animate-spin' : ''}`} />
            <span>{autoOrbit ? 'Rotating' : '360° Cycle'}</span>
          </button>
        </div>

        {/* 3D Tilted Hardware Render */}
        <div
          className="relative w-[74%] h-[74%] sm:w-[78%] sm:h-[78%] flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <img
            src={currentAngle.src}
            alt={`${meter.name} ${currentAngle.label} view of a smart electricity sub-meter`}
            decoding="async"
            className="max-w-full max-h-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.9)]"
            draggable={false}
          />

          {/* Technical Callout Pins on Front Face */}
          {isFront &&
            meter.hotspots.map((hs) => {
              const open = activeHotspot === hs.id;
              return (
                <div
                  key={hs.id}
                  style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${open ? 'z-40' : 'z-20'}`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveHotspot(open ? null : hs.id);
                    }}
                    aria-label={hs.label}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform ${
                      open
                        ? 'bg-signal border-signal text-void scale-110'
                        : 'bg-void/85 border-signal/80 text-signal hover:scale-110'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-current" />
                  </button>
                  {open && (
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-8 w-56 sm:w-60 bg-ink/95 border border-white/25 p-3 shadow-2xl backdrop-blur-md text-left z-30">
                      <p className="t-meta text-signal mb-1">{hs.label}</p>
                      <p className="text-xs text-heading/85 leading-relaxed">{hs.detail}</p>
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        {/* Bottom caption & interaction hint (unobtrusive on mobile) */}
        <div className="absolute bottom-3 inset-x-3 sm:inset-x-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="hidden sm:inline-block bg-void/85 border border-line px-2.5 py-1 text-[11px] font-mono text-muted">
            {isFront
              ? 'MOVE POINTER TO TILT · CLICK YELLOW NODES TO INSPECT'
              : 'MOVE POINTER ACROSS HARDWARE TO INSPECT 3D PERSPECTIVE'}
          </span>
          <span className="ml-auto bg-void/85 border border-line px-2.5 py-1 t-meta text-heading/80">
            {angleIdx + 1} / {meter.angles.length}
          </span>
        </div>
      </div>

      {/* Angle Thumbnail Selector Strip */}
      <div className="grid grid-cols-4 border-t border-line bg-band">
        {meter.angles.map((a, idx) => {
          const active = idx === angleIdx;
          return (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setAutoOrbit(false);
                setAngleIdx(idx);
                setActiveHotspot(null);
              }}
              className={`group flex flex-col items-center gap-2 p-2.5 md:p-3 border-r last:border-r-0 border-line transition-colors ${
                active ? 'bg-surface' : 'hover:bg-white/[0.03]'
              }`}
            >
              <div
                className={`w-full aspect-square bg-void border overflow-hidden flex items-center justify-center p-1.5 ${
                  active ? 'border-signal' : 'border-line group-hover:border-white/30'
                }`}
              >
                <img
                  src={a.src}
                  alt={`${meter.name} ${a.label} view of a smart electricity sub-meter`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span
                className={`font-mono text-[10px] md:text-[11px] uppercase tracking-[0.06em] truncate max-w-full ${
                  active ? 'text-signal' : 'text-muted group-hover:text-heading'
                }`}
              >
                {a.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Caption + PDF bar */}
      <div className="px-4 py-3 border-t border-line bg-ink flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted leading-relaxed">{currentAngle.caption}</p>
        {onOpenDatasheet && (
          <button
            type="button"
            onClick={() => onOpenDatasheet(meter)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-signal hover:underline shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview Spec PDF</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function HardwareViewerModal({
  meter,
  onClose,
  onOpenDatasheet,
}: {
  meter: MeterProduct | null;
  onClose: () => void;
  onOpenDatasheet: (meter: MeterProduct) => void;
}) {
  useEffect(() => {
    if (!meter) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [meter, onClose]);

  if (!meter) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-void/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${meter.name} in 3D`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-ink border border-white/20 animate-spec-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-line bg-band">
          <div className="flex items-center gap-3">
            <Box className="w-4 h-4 text-signal" />
            <div>
              <p className="t-meta text-muted">{meter.kicker}</p>
              <h3 className="text-base font-medium text-heading">{meter.name} — Interactive Inspection</h3>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={meter.datasheet.url}
              download={meter.datasheet.filename}
              className="hidden sm:inline-flex btn-terra !py-2 !px-3.5 !text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Spec PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close hardware inspector"
              className="w-9 h-9 border border-line bg-surface hover:bg-white/10 text-heading flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="p-4 md:p-6">
          <InteractiveMeterStage
            meter={meter}
            onOpenDatasheet={(m) => {
              onClose();
              onOpenDatasheet(m);
            }}
          />
        </div>
      </div>
    </div>
  );
}
