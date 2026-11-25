import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_GUIDES } from '../../data/sampleGuides';
import { Link } from 'react-router-dom';

export function ContextualGuidePanel({ onInsertSnippet }) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState('gd-01');

  const filteredGuides = SAMPLE_GUIDES.filter((g) => {
    const q = search.toLowerCase();
    return (
      g.title.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  return (
    <Card className="h-full flex flex-col border-slate-200">
      <CardHeader className="py-3.5 px-4 bg-slate-50/70 border-b border-slate-200">
        <div className="flex items-center justify-between w-full">
          <CardTitle className="text-xs uppercase font-mono tracking-wider text-slate-800 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Contextual Guide Center</span>
          </CardTitle>
          <Link
            to="/app/guide"
            className="text-[11px] text-blue-600 hover:underline flex items-center gap-0.5"
            title="Browse all university policies"
          >
            Full Wiki <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </CardHeader>

      {/* Guide Search */}
      <div className="p-3 border-b border-slate-100 bg-white">
        <Input
          placeholder="Search attendance, extension rules, exams..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={Search}
          className="text-xs py-1.5"
        />
      </div>

      {/* Accordion List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredGuides.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No matching guides found for "{search}".
          </div>
        ) : (
          filteredGuides.map((guide) => {
            const isExpanded = expandedId === guide.id;

            return (
              <div
                key={guide.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-all"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : guide.id)}
                  className="w-full p-3 text-left flex items-start justify-between gap-2 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="text-[10px] font-mono text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded font-semibold uppercase">
                      {guide.category}
                    </span>
                    <h5 className="text-xs font-bold text-slate-900 mt-1">
                      {guide.title}
                    </h5>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {guide.shortSummary}
                    </p>
                  </div>
                  <div className="text-slate-400 mt-1">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-3 pb-3 pt-1 border-t border-slate-100 text-xs text-slate-700 space-y-2 bg-slate-50/30">
                    <div className="text-[11px] leading-relaxed whitespace-pre-line text-slate-600">
                      {guide.content.trim()}
                    </div>

                    {guide.suggestedActions && (
                      <div className="pt-2 border-t border-slate-200/60 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] text-slate-400 font-mono">Suggested:</span>
                        {guide.suggestedActions.map((act, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => onInsertSnippet && onInsertSnippet(act)}
                            className="text-[10px] font-medium bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 rounded px-2 py-0.5 transition-colors cursor-pointer"
                          >
                            + {act}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="p-2.5 bg-slate-50 border-t border-slate-200 text-center">
        <p className="text-[10px] text-slate-400 font-mono">
          Synced with University Regulations Handbook (2026-27)
        </p>
      </div>
    </Card>
  );
}
