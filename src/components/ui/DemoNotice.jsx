import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function DemoNoticeBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { t } = useLanguage();

  if (dismissed) return null;

  return (
    <div className="bg-slate-900 text-slate-200 text-xs px-4 py-2 border-b border-slate-800 flex items-center justify-between gap-3 z-30">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1 font-semibold text-blue-400 bg-blue-950/60 border border-blue-800/80 px-2 py-0.5 rounded text-[11px] uppercase tracking-wider font-mono">
          <Info className="w-3 h-3" /> {t('Stage 1 Demo')}
        </span>
        <span className="text-slate-300">
          {t('This is an interactive frontend prototype with simulated data. Authentication, Supabase, and real-time backend persistence will be integrated in subsequent stages.')}
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function DemoDataBadge({ text = 'Demonstration Data', className = '' }) {
  const { t } = useLanguage();
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/80 ${className}`}
      title={t('Fictional demonstration data. No real personal records are stored or exposed.')}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
      {t(text)}
    </span>
  );
}
