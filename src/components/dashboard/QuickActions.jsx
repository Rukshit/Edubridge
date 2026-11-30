import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function QuickActions({ actions = [], title = 'Quick Actions', className = '' }) {
  const { t } = useLanguage();

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-600" />
          {t(title)}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {actions.map((act, idx) => {
          const Icon = act.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={act.onClick}
              className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-400 hover:shadow-xs transition-all text-left flex flex-col justify-between group cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-blue-600 group-hover:border-blue-200 transition-colors mb-2">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {t(act.label)}
                </p>
                {act.description && (
                  <p className="text-[10px] text-slate-500 mt-0.5 line-clamp-1">
                    {t(act.description)}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
