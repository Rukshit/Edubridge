import React, { useState } from 'react';
import {
  FileCheck2,
  Calendar,
  Clock,
  Download,
  Upload,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { Modal } from '../../components/ui/Modal';
import { SAMPLE_ASSIGNMENTS } from '../../data/sampleAssignments';
import { useLanguage } from '../../context/LanguageContext';

export function AssignmentsPage() {
  const { t } = useLanguage();
  const [assignments, setAssignments] = useState(SAMPLE_ASSIGNMENTS);
  const [activeTab, setActiveTab] = useState('ALL');
  const [search, setSearch] = useState('');
  const [submitModalAsg, setSubmitModalAsg] = useState(null);
  const [fileName, setFileName] = useState('');
  const [submissionNotes, setSubmissionNotes] = useState('');

  const filtered = assignments.filter((a) => {
    const matchTab = activeTab === 'ALL' || a.status === activeTab;
    const matchSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.courseCode.toLowerCase().includes(search.toLowerCase()) ||
      a.courseName.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const pendingCount = assignments.filter((a) => a.status === 'Pending').length;
  const gradedCount = assignments.filter((a) => a.status === 'Graded').length;

  const tabs = [
    { id: 'ALL', label: 'All Coursework', badge: assignments.length },
    { id: 'Pending', label: t('asgn_pending'), badge: pendingCount },
    { id: 'Graded', label: t('asgn_graded'), badge: gradedCount },
  ];

  const handleSubmitAssignment = (e) => {
    e.preventDefault();
    if (!submitModalAsg) return;

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === submitModalAsg.id
          ? {
              ...item,
              status: 'Submitted',
              submissionDate: '2026-10-13 13:00',
              attachment: fileName || 'Submitted_Archive.zip',
            }
          : item
      )
    );

    alert(`Demonstration: "${submitModalAsg.title}" marked as submitted! Status updated locally.`);
    setSubmitModalAsg(null);
    setFileName('');
    setSubmissionNotes('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              {t('asgn_title')}
            </h2>
            <Badge variant="indigo" size="sm">
              Continuous Assessment
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Track problem sets, lab reports, capstone deliverables, and instructor feedback rubrics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="warning" size="md">
            {pendingCount} Deadlines Approaching
          </Badge>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3 rounded-xl border border-slate-200">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search assignments or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Assignment List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
            No coursework matching the selected criteria.
          </div>
        ) : (
          filtered.map((asg) => {
            const isPending = asg.status === 'Pending';
            const isGraded = asg.status === 'Graded';

            return (
              <Card key={asg.id} className="p-5 hover:border-slate-300 transition-all">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {asg.courseCode}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {asg.courseName}
                      </span>
                      <Badge
                        variant={isPending ? 'warning' : isGraded ? 'success' : 'info'}
                        size="sm"
                      >
                        {asg.status}
                      </Badge>
                      <span className="text-[11px] font-mono text-slate-400">
                        {asg.weightage}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">
                      {asg.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {asg.description}
                    </p>

                    {asg.feedback && (
                      <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg text-xs text-emerald-900">
                        <strong>Instructor Feedback:</strong> {asg.feedback}
                      </div>
                    )}

                    {asg.attachment && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200/60 font-mono">
                        <FileText className="w-3.5 h-3.5 text-blue-600" />
                        <span>{asg.attachment}</span>
                      </div>
                    )}
                  </div>

                  {/* Submission and score status column */}
                  <div className="text-right shrink-0 md:min-w-[160px] flex flex-col justify-between pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div>
                      {isGraded ? (
                        <div>
                          <span className="text-2xl font-black font-mono text-emerald-600">
                            {asg.earnedPoints}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">
                            {' '}/ {asg.totalPoints} pts
                          </span>
                          <span className="text-[10px] text-slate-400 block font-mono">
                            Graded by Instructor
                          </span>
                        </div>
                      ) : (
                        <div>
                          <span className="text-xs font-mono font-semibold text-rose-600 block">
                            Due: {asg.dueDate} ({asg.dueTime})
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            Max: {asg.totalPoints} Points
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4">
                      {isPending ? (
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => setSubmitModalAsg(asg)}
                          icon={Upload}
                        >
                          Submit Coursework
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => alert(`Reviewing submission history for ${asg.title}`)}
                        >
                          View Submission
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Submission Modal */}
      <Modal
        isOpen={!!submitModalAsg}
        onClose={() => setSubmitModalAsg(null)}
        title={`Submit: ${submitModalAsg?.title}`}
        description={`Course: ${submitModalAsg?.courseCode} â€¢ Due by ${submitModalAsg?.dueDate} ${submitModalAsg?.dueTime}`}
      >
        <form onSubmit={handleSubmitAssignment} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              File Attachment
            </label>
            <div className="border border-dashed border-slate-300 rounded-lg p-4 text-center bg-slate-50">
              <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
              <p className="text-xs text-slate-600">
                Click to attach simulation file (.zip, .pdf, .py, .ipynb)
              </p>
              <input
                type="text"
                placeholder="Or enter filename (e.g. Raft_Project_AlexChen.zip)"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="mt-2 w-full p-2 border border-slate-300 rounded text-xs bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Submission Remarks / Test Suite Notes
            </label>
            <textarea
              rows={3}
              placeholder="e.g. Completed Part 1 & 2. Unit tests passing with 98% coverage..."
              value={submissionNotes}
              onChange={(e) => setSubmissionNotes(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs resize-none"
            />
          </div>

          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-900">
            <strong>Demonstration Notice:</strong> Submitting will update the assignment status to "Submitted" in local state.
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSubmitModalAsg(null)}
            >
              Cancel
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Confirm & Submit
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

