import React from 'react';
import { Card } from '../ui/Card';
import { useLanguage } from '../../context/LanguageContext';

export function StatCard({
  title,
  value,
  subvalue,
  icon: Icon,
  badgeText,
  badgeVariant = 'default',
  trend,
  className = '',
}) {
  const { t } = useLanguage();

  const displayValue = typeof value === 'string' ? t(value) : value;

  return (
    <Card className={`p-5 hover:border-slate-300 transition-all ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
            {t(title)}
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-heading">
              {displayValue}
            </span>
            {subvalue && (
              <span className="text-xs font-medium text-slate-500">{t(subvalue)}</span>
            )}
          </div>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-700 shrink-0 shadow-2xs">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(trend || badgeText) && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
          {trend ? (
            <span className="text-slate-600 flex items-center gap-1 font-medium">
              {t(trend)}
            </span>
          ) : (
            <span className="text-slate-400">{t('Status')}</span>
          )}
          {badgeText && (
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {t(badgeText)}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}
