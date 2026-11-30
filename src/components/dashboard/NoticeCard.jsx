import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Calendar, Bell, ChevronRight, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function NoticeCard({ notice, onSelect }) {
  const { t } = useLanguage();
  const priorityVariant =
    notice.priority === 'Urgent'
      ? 'danger'
      : notice.priority === 'High'
      ? 'warning'
      : 'info';

  return (
    <Card
      hover
      className="p-4 cursor-pointer transition-all"
      onClick={() => onSelect && onSelect(notice)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant={priorityVariant} size="sm">
              {t(notice.priority)}
            </Badge>
            <span className="text-[11px] font-mono text-slate-400">
              {t(notice.category)}
            </span>
            <span className="text-[11px] text-slate-400">• {notice.date}</span>
          </div>

          <h4 className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1">
            {t(notice.title)}
          </h4>

          <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
            {t(notice.summary)}
          </p>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-1">
              <User className="w-3 h-3" /> {notice.publishedBy}
            </span>
            <span className="text-blue-600 font-medium flex items-center gap-0.5">
              {t('Read bulletin')} <ChevronRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function MeetingCard({ meeting, onOpen }) {
  const { t } = useLanguage();

  return (
    <Card className="p-4 border-l-4 border-l-blue-600">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="indigo" size="sm">
              {t(meeting.type)}
            </Badge>
            <span className="text-[11px] font-mono text-slate-500">
              {meeting.date} ({meeting.time})
            </span>
          </div>

          <h4 className="text-sm font-semibold text-slate-900 mt-1">
            {t(meeting.title)}
          </h4>

          <p className="text-xs text-slate-600 leading-relaxed">
            {t(meeting.agenda)}
          </p>

          <div className="pt-2 flex items-center gap-4 text-xs text-slate-500">
            <span>
              <strong>{t('Student:')}</strong> {meeting.studentName}
            </span>
            <span>
              <strong>{t('Mentor:')}</strong> {meeting.teacherName}
            </span>
            <span>
              <strong>{t('Parent:')}</strong> {meeting.parentName}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          {t(meeting.languageAssistance)}
        </span>
        <button
          type="button"
          onClick={() => onOpen && onOpen(meeting)}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
        >
          {t('View Meeting Details')} &rarr;
        </button>
      </div>
    </Card>
  );
}
