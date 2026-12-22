import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import type { MeterProduct } from '../data/products';

export function DatasheetModal({
  meter,
  onClose,
}: {
  meter: MeterProduct | null;
  onClose: () => void;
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
      aria-label={`${meter.name} Specification Sheet`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[88vh] bg-ink border border-white/20 flex flex-col overflow-hidden animate-spec-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-line bg-band">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 border border-line bg-surface flex items-center justify-center text-signal shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="t-meta text-muted truncate">
                OFFICIAL DATASHEET · {meter.datasheet.pages} PAGES · {meter.datasheet.revision}
              </p>
              <h3 className="text-sm md:text-base font-medium text-heading truncate">
                {meter.datasheet.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={meter.datasheet.url}
              download={meter.datasheet.filename}
              className="btn-terra !py-2.5 !px-4 !text-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={meter.datasheet.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terra-ghost !py-2.5 !px-3.5 !text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close datasheet viewer"
              className="w-9 h-9 border border-line bg-surface hover:bg-white/10 text-heading flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-surface relative">
          <iframe
            src={`${meter.datasheet.url}#toolbar=1&navpanes=0`}
            title={meter.datasheet.title}
            className="w-full h-full border-0 bg-[#1a1a1c]"
          />
        </div>
      </div>
    </div>
  );
}
