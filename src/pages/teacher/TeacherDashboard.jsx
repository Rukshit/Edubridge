import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,
  BookOpen,
  FileCheck2,
  Video,
  MessageSquareShare,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  AlertTriangle,
  PlusCircle,
  Bell,
  GraduationCap,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { StatCard } from '../../components/dashboard/StatCard';
import { QuickActions } from '../../components/dashboard/QuickActions';
import { CURRENT_TEACHER } from '../../data/sampleTeachers';
import { SAMPLE_STUDENTS } from '../../data/sampleStudents';
import { SAMPLE_NOTICES } from '../../data/sampleNotices';
import { SAMPLE_MEETINGS } from '../../data/sampleMeetings';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';

export function TeacherDashboard() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const teacher = CURRENT_TEACHER;
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL'); // ALL, Low, Moderate
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = SAMPLE_STUDENTS.filter((st) => {
    const matchSearch =
      st.name.toLowerCase().includes(search.toLowerCase()) ||
      st.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchRisk = riskFilter === 'ALL' || st.riskLevel === riskFilter;
    return matchSearch && matchRisk;
  });

  const teacherActions = [
    {
      label: 'Mark Daily Attendance',
      description: 'Record roll call for CS301',
      icon: CheckCircle2,
      onClick: () => navigate('/app/attendance'),
    },
    {
      label: 'Create Assignment',
      description: 'Publish problem set or lab',
      icon: PlusCircle,
      onClick: () => navigate('/app/assignments'),
    },
    {
      label: 'Open Tri-Party Room',
      description: 'Consult with student & parent',
      icon: MessageSquareShare,
      onClick: () => navigate('/app/communication/std-101'),
    },
    {
      label: 'Schedule Parent Conference',
      description: 'Set advising slot',
      icon: Video,
      onClick: () => navigate('/app/meetings'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Teacher Profile Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-medium text-emerald-300 bg-emerald-950/80 border border-emerald-700/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Faculty & Academic Advisor Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 font-heading">
            {teacher.name}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            {teacher.title} • {teacher.department}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-slate-400 font-mono">
            <span>Office: {teacher.officeHours}</span>
            <span>•</span>
            <span>Languages: {teacher.languages.join(', ')}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-center">
          <Button
            variant="accent"
            size="sm"
            onClick={() => navigate('/app/communication/std-101')}
            icon={MessageSquareShare}
          >
            Open Primary Mentee Room
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Assigned Mentees"
          value={teacher.assignedMenteesCount}
          subvalue="Undergraduates"
          icon={Users}
          badgeText="Active Roster"
          trend="4 Need Attendance Follow-up"
        />

        <StatCard
          title="Active Classes"
          value={teacher.activeClassesCount}
          subvalue="Courses This Term"
          icon={BookOpen}
          badgeText="CS301 & CS402"
          trend="Avg Attendance: 88.2%"
        />

        <StatCard
          title="Pending Submissions"
          value="18"
          subvalue="Awaiting Grading"
          icon={FileCheck2}
          badgeText="Raft Milestone"
          trend="Due for grading in 2 days"
        />

        <StatCard
          title="Scheduled Conferences"
          value="3"
          subvalue="Tri-Party Meetings"
          icon={Video}
          badgeText="Upcoming"
          trend="Next: Oct 22 (Alex Chen)"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={teacherActions} title="Faculty Quick Operations" />

      {/* Assigned Student Roster with Search and Filter */}
      <Card>
        <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600" />
              Assigned Mentorship Roster (Sample Records)
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any student to view academic summary or launch the tri-party Communication Room.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search student or roll no..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="text-xs py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
            >
              <option value="ALL">{t('All Risk Levels')}</option>
              <option value="Low">Low Risk (&gt;75%)</option>
              <option value="Moderate">Moderate Risk (&lt;75%)</option>
            </select>
          </div>
        </CardHeader>

        {/* Table View */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-mono text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">{t('Student')}</th>
                <th className="py-3 px-4">{t('Roll Number')}</th>
                <th className="py-3 px-4">{t('Overall Attendance')}</th>
                <th className="py-3 px-4">{t('Current CGPA')}</th>
                <th className="py-3 px-4">{t('Linked Parent')}</th>
                <th className="py-3 px-4">{t('Language')}</th>
                <th className="py-3 px-4 text-right">{t('Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    No matching student records found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-[11px]">
                          {st.initials}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900 block">
                            {st.name}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {st.program.split(' ')[0]} • Year 3
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono font-medium text-slate-700">
                      {st.rollNo}
                    </td>

                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-bold font-mono ${
                            st.attendanceOverall >= 75
                              ? 'text-emerald-600'
                              : 'text-rose-600'
                          }`}
                        >
                          {st.attendanceOverall}%
                        </span>
                        {st.attendanceOverall < 75 && (
                          <Badge variant="danger" size="sm">
                            Warning
                          </Badge>
                        )}
                      </div>
                    </td>

                    <td className="py-3 px-4 font-mono font-semibold text-slate-800">
                      {st.gpa}
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      <span className="block font-medium">{st.parentName}</span>
                      <span className="text-[10px] text-slate-400">{st.parentContact}</span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="text-[10px] font-mono font-medium bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                        {st.nativeLanguage}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedStudent(st)}
                          className="text-xs"
                          title="View Profile Summary"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => navigate(`/app/communication/${st.id}`)}
                          className="text-xs"
                          icon={MessageSquareShare}
                        >
                          Open Room
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Student Profile Detail Modal */}
      <Modal
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.name}
        description={`Roll #${selectedStudent?.rollNo} • ${selectedStudent?.program}`}
      >
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Overall Attendance
              </span>
              <span className="text-lg font-bold text-slate-900">
                {selectedStudent?.attendanceOverall}%
              </span>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Current CGPA
              </span>
              <span className="text-lg font-bold text-slate-900">
                {selectedStudent?.gpa}
              </span>
            </div>
          </div>

          <div>
            <h5 className="font-semibold text-slate-900 mb-1">Linked Guardian:</h5>
            <p className="text-slate-600">
              {selectedStudent?.parentName} • Contact: {selectedStudent?.parentContact}
            </p>
            <p className="text-slate-500 text-[11px] mt-0.5">
              Preferred Language: {selectedStudent?.nativeLanguage}
            </p>
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedStudent(null)}
            >
              Close
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                const id = selectedStudent.id;
                setSelectedStudent(null);
                navigate(`/app/communication/${id}`);
              }}
              icon={MessageSquareShare}
            >
              Launch Communication Room
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
