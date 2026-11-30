import React, { useState } from 'react';
import {
  CalendarDays,
  Clock,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Filter,
  Video,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useLanguage } from '../../context/LanguageContext';

export function CalendarPage() {
  const { t } = useLanguage();
  const [filterType, setFilterType] = useState('ALL');

  const events = [
    {
      date: '2026-10-15',
      time: '14:00 - 16:00',
      title: 'Dr. Sarah Jenkins Faculty Office Hours',
      type: 'Office Hours',
      location: 'Faculty Building Room CS-304',
      badge: 'Advising',
      color: 'border-l-blue-500',
    },
    {
      date: '2026-10-18',
      time: '11:00 - 11:30',
      title: 'Student–Mentor Advising (Marcus Dubois)',
      type: 'Meeting',
      location: 'CS-304 & Virtual Room',
      badge: 'Tri-Party',
      color: 'border-l-purple-500',
    },
    {
      date: '2026-10-20',
      time: '23:59',
      title: 'CS301 Raft Consensus Protocol Due',
      type: 'Deadline',
      location: 'Online Submission Portal',
      badge: 'Major Deliverable',
      color: 'border-l-amber-500',
    },
    {
      date: '2026-10-22',
      time: '15:30 - 16:00',
      title: 'Tri-Party Academic Review: Alex Chen, Mentor & Parent',
      type: 'Meeting',
      location: 'EduBridge Video Conference Room',
      badge: 'Spanish Interpreted',
      color: 'border-l-emerald-500',
    },
    {
      date: '2026-10-25',
      time: '17:00',
      title: 'CS304 Database Query Optimization Benchmark Due',
      type: 'Deadline',
      location: 'Online Submission Portal',
      badge: 'Lab Report',
      color: 'border-l-amber-500',
    },
    {
      date: '2026-10-28',
      time: 'All Day',
      title: 'Autumn Mid-Term Reading Day',
      type: 'Holiday',
      location: 'Campus Wide',
      badge: 'No Lectures',
      color: 'border-l-slate-400',
    },
    {
      date: '2026-11-03',
      time: '09:00 - 12:00',
      title: 'Mid-Semester Examinations Commence (CS301)',
      type: 'Exam',
      location: 'Main Examination Hall B',
      badge: 'Formal Exam',
      color: 'border-l-rose-500',
    },
  ];

  const filteredEvents = events.filter((e) => {
    if (filterType === 'ALL') return true;
    return e.type === filterType;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {t('cal_title')} & Schedule
            </h2>
            <Badge variant="indigo" size="sm">
              October – November 2026
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Consolidated timeline for project milestones, exams, faculty office hours, and university deadlines.
          </p>
        </div>

        {/* Filter by Event Type */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium">Filter:</span>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-xs py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
          >
            <option value="ALL">All Events</option>
            <option value="Deadline">Deadlines</option>
            <option value="Meeting">Conferences</option>
            <option value="Exam">Examinations</option>
            <option value="Office Hours">Office Hours</option>
          </select>
        </div>
      </div>

      {/* Events Timeline Cards */}
      <div className="space-y-3">
        {filteredEvents.map((evt, idx) => (
          <Card
            key={idx}
            className={`p-4 border-l-4 ${evt.color} hover:border-slate-300 transition-all`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="default" size="sm">
                    {evt.type}
                  </Badge>
                  <span className="text-xs font-mono font-bold text-slate-900">
                    {evt.date}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    • {evt.time}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900">
                  {evt.title}
                </h4>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{evt.location}</span>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                  {evt.badge}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
