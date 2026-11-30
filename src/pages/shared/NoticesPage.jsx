import React, { useState } from 'react';
import {
  BellRing,
  Search,
  Filter,
  Calendar,
  User,
  Clock,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Modal } from '../../components/ui/Modal';
import { SAMPLE_NOTICES } from '../../data/sampleNotices';
import { useLanguage } from '../../context/LanguageContext';

export function NoticesPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [activeNotice, setActiveNotice] = useState(null);

  const categories = [
    { id: 'ALL', label: 'All Bulletins' },
    { id: 'Examination', label: 'Examination' },
    { id: 'Academic', label: 'Academic' },
    { id: 'Campus Life', label: 'Campus Life' },
    { id: 'Administrative', label: 'Administrative' },
  ];

  const filteredNotices = SAMPLE_NOTICES.filter((notice) => {
    const matchCategory =
      selectedCategory === 'ALL' || notice.category === selectedCategory;
    const matchSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.summary.toLowerCase().includes(search.toLowerCase()) ||
      notice.department.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Official University Circulars & Notices
            </h2>
            <Badge variant="indigo" size="sm">
              Live Bulletins
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Verified circulars from the Dean of Academic Affairs, Examination Cell, and Student Mentorship.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="danger" size="md">
            1 Urgent Notice
          </Badge>
        </div>
      </div>

      {/* Category Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3 rounded-xl border border-slate-200">
        <Tabs
          tabs={categories}
          activeTab={selectedCategory}
          onChange={setSelectedCategory}
        />

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search circulars..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Notice Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotices.map((notice) => {
          const priorityVariant =
            notice.priority === 'Urgent'
              ? 'danger'
              : notice.priority === 'High'
              ? 'warning'
              : 'info';

          return (
            <Card
              key={notice.id}
              hover
              onClick={() => setActiveNotice(notice)}
              className="p-5 cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Badge variant={priorityVariant} size="sm">
                      {notice.priority}
                    </Badge>
                    <span className="text-[11px] font-mono text-slate-500">
                      {notice.category}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {notice.date}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                  {notice.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {notice.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  {notice.publishedBy}
                </span>
                <span className="text-blue-600 font-medium flex items-center gap-1">
                  Read Full Notice &rarr;
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Notice Reader Dialog */}
      <Modal
        isOpen={!!activeNotice}
        onClose={() => setActiveNotice(null)}
        title={activeNotice?.title}
        description={`Published by ${activeNotice?.publishedBy} • ${activeNotice?.date}`}
        maxWidth="max-w-xl"
      >
        <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="flex items-center gap-2 flex-wrap p-2.5 rounded-lg bg-slate-50 border border-slate-200">
            <span className="font-semibold text-slate-800">Department:</span>
            <span>{activeNotice?.department}</span>
            <span>•</span>
            <span className="font-semibold text-slate-800">Audience:</span>
            <span>{activeNotice?.targetRoles?.join(', ')}</span>
            <span>•</span>
            <span className="font-mono text-slate-500">{activeNotice?.readTime}</span>
          </div>

          <p className="text-sm font-medium text-slate-900">
            {activeNotice?.summary}
          </p>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs whitespace-pre-line text-slate-800">
            {activeNotice?.fullContent}
          </div>

          <div className="pt-2 flex justify-between items-center border-t border-slate-100 text-[11px] text-slate-400">
            <span>Official University Document Ref: EDU-{activeNotice?.id?.toUpperCase()}</span>
            <Button variant="primary" size="sm" onClick={() => setActiveNotice(null)}>
              Done Reading
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
