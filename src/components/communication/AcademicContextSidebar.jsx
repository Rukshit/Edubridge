import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import {
  GraduationCap,
  CalendarCheck2,
  Clock,
  BookOpen,
  AlertCircle,
  FileText,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function AcademicContextSidebar({ student }) {
  if (!student) return null;

  return (
    <div className="space-y-4">
      {/* Student Profile Card */}
      <Card className="p-4 bg-slate-900 text-white border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-base shadow-xs shrink-0">
            {student.initials}
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-sm text-white truncate font-heading">
              {student.name}
            </h3>
            <p className="text-[11px] font-mono text-slate-400 truncate">
              {student.rollNo}
            </p>
            <p className="text-xs text-blue-300 truncate mt-0.5">
              {student.program}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-center text-xs">
          <div className="bg-slate-800/60 p-2 rounded-lg">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              CGPA
            </span>
            <span className="text-base font-bold text-white font-heading">
              {student.gpa}
            </span>
            <span className="text-[9px] text-slate-400 block">Out of 4.0</span>
          </div>
          <div className="bg-slate-800/60 p-2 rounded-lg">
            <span className="text-[10px] uppercase font-mono text-slate-400 block">
              Attendance
            </span>
            <span className="text-base font-bold text-emerald-400 font-heading">
              {student.attendanceOverall}%
            </span>
            <span className="text-[9px] text-emerald-400/80 block">Above 75% req</span>
          </div>
        </div>
      </Card>

      {/* Enrolled Courses Progress */}
      <Card>
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-xs uppercase font-mono tracking-wider text-slate-600 flex items-center justify-between">
            <span>Enrolled Courses</span>
            <Link to="/app/academics" className="text-blue-600 font-sans normal-case hover:underline text-[11px]">
              Full Gradebook &rarr;
            </Link>
          </CardTitle>
        </CardHeader>
        <div className="divide-y divide-slate-100 text-xs">
          {student.coursesEnrolled.map((c) => (
            <div key={c.code} className="p-3 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-800">{c.code}</span>
                <span className="text-slate-500 block text-[11px] truncate max-w-[150px]">
                  {c.name}
                </span>
              </div>
              <div className="text-right">
                <span className="font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-[11px]">
                  {c.grade}
                </span>
                <span className="text-[10px] text-slate-400 block mt-0.5">
                  {c.attendance}% att.
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Pending Deadlines */}
      <Card>
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-xs uppercase font-mono tracking-wider text-slate-600 flex items-center justify-between">
            <span>Pending Deadlines</span>
            <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded">
              2 Due
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 space-y-2">
          <div className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/40 text-xs">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span className="truncate">Raft Consensus Implementation</span>
              <span className="text-[10px] text-amber-700 font-mono">Oct 20</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">CS301 • 100 Pts</p>
          </div>

          <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 text-xs">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span className="truncate">B-Tree Indexing Benchmark</span>
              <span className="text-[10px] text-slate-500 font-mono">Oct 25</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">CS304 • 50 Pts</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
