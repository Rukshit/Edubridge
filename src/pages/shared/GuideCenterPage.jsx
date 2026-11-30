import React, { useState } from 'react';
import {
  BookOpenCheck,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  FileText,
  Share2,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { SAMPLE_GUIDES } from '../../data/sampleGuides';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function GuideCenterPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState('gd-01');

  const categories = [
    { id: 'ALL', label: 'All Guidelines' },
    { id: 'Attendance Policies', label: 'Attendance' },
    { id: 'Assignments & Grading', label: 'Coursework & Grading' },
    { id: 'Examinations', label: 'Examinations' },
    { id: 'College Procedures & FAQs', label: 'Campus FAQs' },
  ];

  const filteredGuides = SAMPLE_GUIDES.filter((g) => {
    const matchCategory =
      selectedCategory === 'ALL' || g.category === selectedCategory;
    const q = search.toLowerCase();
    const matchSearch =
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.keywords.some((k) => k.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {t('guide_title')} & University Wiki
            </h2>
            <Badge variant="indigo" size="sm">
              Official Regulations
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Searchable handbook containing university statutes, grading rubrics, medical condonations, and student dispute protocols.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="md">
            Academic Year 2026-27 Approved
          </Badge>
        </div>
      </div>

      {/* Filter Tabs & Search */}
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
            placeholder="Search rules, condonation, exams..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Guides List */}
      <div className="space-y-4">
        {filteredGuides.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
            No guidelines matching "{search}".
          </div>
        ) : (
          filteredGuides.map((guide) => {
            const isExpanded = expandedId === guide.id;

            return (
              <Card key={guide.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : guide.id)}
                  className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono uppercase font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {guide.category}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        Ref #{guide.id.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {guide.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {guide.shortSummary}
                    </p>
                  </div>

                  <div className="text-slate-400 mt-1 shrink-0">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/40 space-y-4 text-xs">
                    <div className="prose prose-xs max-w-none text-slate-700 leading-relaxed whitespace-pre-line">
                      {guide.content.trim()}
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono text-slate-400">
                          Keywords:
                        </span>
                        {guide.keywords.map((kw, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            navigate('/app/communication/std-101');
                          }}
                          className="text-xs"
                          icon={Share2}
                        >
                          Reference in Tri-Party Room
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
