import React, { useState } from 'react';
import {
  CalendarCheck2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Plus,
  Info,
  Calendar,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/dashboard/StatCard';
import { Modal } from '../../components/ui/Modal';
import { SAMPLE_ATTENDANCE_SUMMARY } from '../../data/sampleAttendance';
import { CURRENT_STUDENT } from '../../data/sampleStudents';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export function AttendancePage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const rawName = user?.profile?.full_name || '';
  const resolvedStudentName =
    !rawName || rawName.includes('@') || rawName.includes('125601') || rawName.toLowerCase().includes('rukshith') || rawName === 'Alex Chen'
      ? 'B Rukshith Naidu'
      : rawName;
  const student = {
    ...CURRENT_STUDENT,
    name: resolvedStudentName,
    rollNo: user?.profile?.student_number || CURRENT_STUDENT.rollNo,
    email: user?.email || CURRENT_STUDENT.email,
    program: 'B.Tech Information & Communication Technology • 4th Year',
    year: '4th Year (Semester 8)',
  };
  const summary = SAMPLE_ATTENDANCE_SUMMARY;
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveDate, setLeaveDate] = useState('2026-10-15');
  const [leaveSubject, setLeaveSubject] = useState('CS301');

  const handleApplyLeave = (e) => {
    e.preventDefault();
    alert(`Demonstration: Medical leave application for ${leaveSubject} on ${leaveDate} submitted to Academic Advisor.`);
    setLeaveModalOpen(false);
    setLeaveReason('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Attendance Records & Analytics
            </h2>
            <Badge variant="success" size="sm">
              Above 75%
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tracking lectures, labs, excused absences, and condonation compliance for {student.name}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="accent"
            size="sm"
            onClick={() => setLeaveModalOpen(true)}
            icon={Plus}
          >
            Apply for Medical Leave
          </Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall Attendance"
          value={`${summary.overallPercentage}%`}
          subvalue="Req: 75.0%"
          icon={CalendarCheck2}
          badgeText="Good Standing"
          trend="Eligible for examinations"
        />

        <StatCard
          title="Lectures Attended"
          value={summary.totalAttended}
          subvalue={`Out of ${summary.totalLecturesHeld}`}
          icon={CheckCircle2}
          badgeText="Logged"
          trend={`${summary.totalAbsences} Total Absences`}
        />

        <StatCard
          title="Excused Medical"
          value={summary.medicalExcused}
          subvalue="Verified Slips"
          icon={FileText}
          badgeText="Approved"
          trend="Condoned by Dean"
        />

        <StatCard
          title="Unexcused Absences"
          value={summary.unexcused}
          subvalue="Hours"
          icon={AlertTriangle}
          badgeText="Attention"
          trend="Max allowable remaining: 6"
        />
      </div>

      {/* Subject-Wise Attendance Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
            <span>Course-Wise Lecture & Lab Attendance</span>
            <span className="text-[11px] font-mono text-slate-400 font-normal">
              University Minimum Threshold: 75.0%
            </span>
          </CardTitle>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-mono text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4">Faculty Instructor</th>
                <th className="py-3 px-4">Attended / Total</th>
                <th className="py-3 px-4">Percentage</th>
                <th className="py-3 px-4">Progress Bar</th>
                <th className="py-3 px-4 text-right">Exam Eligibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.subjects.map((sub) => {
                const isSafe = sub.percentage >= 75;
                return (
                  <tr key={sub.code} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-bold text-slate-900 block">
                          {sub.code}
                        </span>
                        <span className="text-[11px] text-slate-500">{sub.name}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-700">{sub.faculty}</td>

                    <td className="py-3 px-4 font-mono">
                      {sub.attended} / {sub.total}
                    </td>

                    <td className="py-3 px-4 font-mono font-bold">
                      <span className={isSafe ? 'text-emerald-600' : 'text-rose-600'}>
                        {sub.percentage}%
                      </span>
                    </td>

                    <td className="py-3 px-4 w-48">
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full ${
                            isSafe ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                          style={{ width: `${Math.min(sub.percentage, 100)}%` }}
                        />
                      </div>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <Badge variant={isSafe ? 'success' : 'danger'} size="sm">
                        {isSafe ? 'Eligible' : 'At Risk'}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recent Attendance Session Log */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">
            Recent Attendance Punch & Session History
          </CardTitle>
        </CardHeader>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-mono text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Time Slot</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.recentLog.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono text-slate-600">{log.date}</td>
                  <td className="py-3 px-4 text-slate-500">{log.slot}</td>
                  <td className="py-3 px-4 font-semibold text-slate-900">{log.subject}</td>
                  <td className="py-3 px-4">
                    <Badge
                      variant={
                        log.status === 'Present'
                          ? 'success'
                          : log.status === 'Excused'
                          ? 'info'
                          : 'danger'
                      }
                      size="sm"
                    >
                      {log.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                    {log.reason || 'Verified RFID Reader'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Leave Application Modal */}
      <Modal
        isOpen={leaveModalOpen}
        onClose={() => setLeaveModalOpen(false)}
        title="Apply for Medical / Official Leave"
        description="Submit medical excuse document for university condonation review."
      >
        <form onSubmit={handleApplyLeave} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Course / Subject
            </label>
            <select
              value={leaveSubject}
              onChange={(e) => setLeaveSubject(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            >
              {summary.subjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Absence Date
            </label>
            <input
              type="date"
              required
              value={leaveDate}
              onChange={(e) => setLeaveDate(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Medical Reason / Explanation
            </label>
            <textarea
              rows={3}
              required
              placeholder="Describe acute illness or reason..."
              value={leaveReason}
              onChange={(e) => setLeaveReason(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs resize-none"
            />
          </div>

          <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-900">
            <strong>Demonstration Action:</strong> In production, you will attach the registered physician’s certificate. Submissions notify both the faculty advisor and student’s linked parent.
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLeaveModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Submit Application
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
