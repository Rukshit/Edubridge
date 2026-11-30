import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,
  MessageSquareShare,
  CalendarCheck2,
  GraduationCap,
  FileCheck2,
  Video,
  Languages,
  BellRing,
  Globe,
  Clock,
  ArrowRight,
  ShieldCheck,
  Plus,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/dashboard/StatCard';
import { QuickActions } from '../../components/dashboard/QuickActions';
import { MeetingCard } from '../../components/dashboard/NoticeCard';
import { Modal } from '../../components/ui/Modal';
import { CURRENT_PARENT } from '../../data/sampleParents';
import { CURRENT_STUDENT } from '../../data/sampleStudents';
import { SAMPLE_ASSIGNMENTS } from '../../data/sampleAssignments';
import { SAMPLE_NOTICES } from '../../data/sampleNotices';
import { SAMPLE_MEETINGS } from '../../data/sampleMeetings';
import { SAMPLE_ROOM_CONVERSATIONS } from '../../data/sampleChats';
import { getRoomMessages } from '../../lib/communicationStore';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { parentStudentService } from '../../lib/supabaseClient';

export function ParentDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { currentLanguage, t } = useLanguage();

  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [rollNoInput, setRollNoInput] = useState('');
  const [studentNameInput, setStudentNameInput] = useState('');
  const [relationshipInput, setRelationshipInput] = useState('Father');
  const [linkNotice, setLinkNotice] = useState('');

  const [parentLinks, setParentLinks] = useState([]);

  useEffect(() => {
    const parentId = user?.id || 'usr-parent-01';
    const links = parentStudentService.getAllLinksForParent(parentId);
    setParentLinks(links);
  }, [user]);

  const parentName = user?.profile?.full_name || CURRENT_PARENT.name;
  const parentLang = user?.profile?.preferred_language || CURRENT_PARENT.nativeLanguage;
  const student = CURRENT_STUDENT;

  const pendingAssignments = SAMPLE_ASSIGNMENTS.filter((a) => a.status === 'Pending');
  const upcomingMeetings = SAMPLE_MEETINGS.filter((m) => m.status === 'Upcoming');

  const handleRequestLink = (e) => {
    e.preventDefault();
    if (!rollNoInput.trim()) return;

    const newLink = parentStudentService.requestLink({
      parentUserId: user?.id || 'usr-parent-01',
      studentRollNo: rollNoInput.trim(),
      studentName: studentNameInput.trim() || 'Alex Chen',
      relationship: relationshipInput,
    });

    setParentLinks((prev) => [...prev, newLink]);
    setLinkModalOpen(false);
    setRollNoInput('');
    setStudentNameInput('');
    setLinkNotice(`Verification request for student roll #${newLink.student_roll_no} submitted. Awaiting Administrator approval (SRS FR-21).`);
    setTimeout(() => setLinkNotice(''), 5000);
  };

  const parentActions = [
    {
      label: 'Open Tri-Party Room',
      description: 'Message mentor & Alex',
      icon: MessageSquareShare,
      onClick: () => navigate('/app/communication/std-101'),
    },
    {
      label: 'View Detailed Attendance',
      description: 'Check attendance history',
      icon: CalendarCheck2,
      onClick: () => navigate('/app/attendance'),
    },
    {
      label: 'Review Coursework Grades',
      description: 'Check internal marks',
      icon: GraduationCap,
      onClick: () => navigate('/app/academics'),
    },
    {
      label: 'Parent–Teacher Meetings',
      description: 'Confirm advising schedule',
      icon: Video,
      onClick: () => navigate('/app/meetings'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Linked Student Summary Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-purple-950 text-white rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-purple-300 bg-purple-950/80 border border-purple-700/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
                {t("Parent & Guardian Portal (SRS FR-21)")}
              </span>
              <span className="text-xs font-mono text-slate-300">
                {t("Preferred Language:")} {parentLang.toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading">
              {parentName}
            </h2>
            <p className="text-sm text-slate-300">
              Authorized to view academic records for linked student:{' '}
              <strong className="text-white font-semibold">
                {student.name} ({student.rollNo})
              </strong>{' '}
              • {student.program}
            </p>
            <div className="text-xs text-purple-200 flex items-center gap-2 pt-1 font-mono">
              <Globe className="w-3.5 h-3.5" />
              <span>
                {t("Simultaneous translation enabled for messages and official announcements.")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-center flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLinkModalOpen(true)}
              className="bg-purple-900/60 border-purple-600/80 text-white hover:bg-purple-800"
              icon={Plus}
            >
              Link Another Student
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => navigate('/app/communication/std-101')}
              icon={MessageSquareShare}
            >
              Open Communication Room
            </Button>
          </div>
        </div>
      </div>

      {linkNotice && (
        <div className="p-3 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{linkNotice}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Student Attendance"
          value={`${student.attendanceOverall}%`}
          subvalue="Req: 75.0%"
          icon={CalendarCheck2}
          badgeText="Good Standing"
          trend="Above university minimum threshold"
        />

        <StatCard
          title="Cumulative CGPA"
          value={student.gpa}
          subvalue="Out of 4.00"
          icon={GraduationCap}
          badgeText={student.academicStanding}
          trend="Dean's List Honoree"
        />

        <StatCard
          title="Course Assignments"
          value={pendingAssignments.length}
          subvalue="Active Tasks"
          icon={FileCheck2}
          badgeText="In Progress"
          trend="Raft Consensus & B-Trees"
        />

        <StatCard
          title="Upcoming Advising"
          value="Oct 22"
          subvalue="15:30 UTC"
          icon={Video}
          badgeText="Tri-Party Conference"
          trend="With Dr. Sarah Jenkins"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={parentActions} title="Guardian Actions" />

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Academic Progress & Recent Communication */}
        <div className="lg:col-span-7 space-y-6">
          {/* Recent Communication Feed from Room */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2">
                  <MessageSquareShare className="w-4 h-4 text-purple-600" />
                  {t("Tri-Party Room Update (With Academic Advisor)")}
                </span>
                <Link
                  to="/app/communication/std-101"
                  className="text-xs font-medium text-purple-600 hover:underline font-sans"
                >
                  {t("Enter Room")} &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="p-4 space-y-3">
              {(() => {
                const roomMsgs = getRoomMessages('std-101');
                const latestMsg = roomMsgs && roomMsgs.length > 0 ? roomMsgs[roomMsgs.length - 1] : null;
                const activeCode = currentLanguage?.code || 'en';
                const msgText = latestMsg
                  ? ((latestMsg.translations && latestMsg.translations[activeCode]) || t(latestMsg.originalText) || latestMsg.originalText)
                  : t('I scheduled our upcoming Tri-Party Academic Review for October 22 at 15:30. Simultaneous translation will be active on the call. Please confirm if that slot works for both of you.');

                return (
                  <div className="p-3.5 rounded-xl bg-purple-50/40 border border-purple-100 text-xs space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-bold text-slate-800">
                        {latestMsg?.senderName || t("Dr. Sarah Jenkins (Advisor)")} ({latestMsg?.senderRole || "Advisor"})
                      </span>
                      <span className="font-mono">{latestMsg?.timestamp || t("Today at 09:30")}</span>
                    </div>
                    <p className="text-slate-800 leading-relaxed">
                      "{msgText}"
                    </p>
                    <div className="pt-1 text-[11px] text-purple-700 font-mono flex items-center justify-between">
                      <span>{t("Translated into preferred language • Verified Advisor Message")}</span>
                      <span className="text-[10px] text-slate-400">1 Week Retention • Shared With All 4</span>
                    </div>
                  </div>
                );
              })()}

              <div className="text-center pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/app/communication/std-101')}
                  className="w-full justify-center"
                >
                  {t("Send Response to Mentor")}
                </Button>
              </div>
            </div>
          </Card>

          {/* Current Academic Standing & Courses */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  {t("Enrolled Subjects & Attendance Breakdown")}
                </span>
                <Link
                  to="/app/academics"
                  className="text-xs font-medium text-blue-600 hover:underline font-sans"
                >
                  {t("Full Details")} &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100 text-xs">
              {student.coursesEnrolled.map((course) => (
                <div
                  key={course.code}
                  className="p-3.5 flex items-center justify-between hover:bg-slate-50/50"
                >
                  <div>
                    <span className="font-semibold text-slate-900">
                      {course.code} — {course.name}
                    </span>
                    <span className="text-slate-400 block text-[11px]">
                      Attendance: {course.attendance}%
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                      {t("Grade:")} {course.grade}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column (5 cols): Upcoming Conference & Bulletins */}
        <div className="lg:col-span-5 space-y-6">
          {/* Upcoming Conference */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-emerald-600" />
                  {t("Upcoming Parent–Teacher Conference")}
                </span>
                <Link
                  to="/app/meetings"
                  className="text-xs font-medium text-emerald-600 hover:underline font-sans"
                >
                  {t("Manage")} &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              {upcomingMeetings.slice(0, 1).map((m) => (
                <MeetingCard key={m.id} meeting={m} onOpen={() => navigate('/app/meetings')} />
              ))}
            </CardContent>
          </Card>

          {/* Notices Affecting Parents */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2">
                  <BellRing className="w-4 h-4 text-amber-600" />
                  {t("University Notices for Families")}
                </span>
                <Link
                  to="/app/notices"
                  className="text-xs font-medium text-amber-600 hover:underline font-sans"
                >
                  {t("All Circulars")} &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {SAMPLE_NOTICES.filter((n) => n.targetRoles.includes('Parent')).map((notice) => (
                <div key={notice.id} className="p-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="warning" size="sm">
                      {notice.priority}
                    </Badge>
                    <span className="text-[11px] font-mono text-slate-400">
                      {notice.date}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900">
                    {notice.title}
                  </h5>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                    {notice.summary}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Link Student Modal (SRS FR-21) */}
      <Modal
        isOpen={linkModalOpen}
        onClose={() => setLinkModalOpen(false)}
        title={t("Link Student Account")}
        description={t("Establish an authorized parent-student relationship to view academic progress.")}
      >
        <form onSubmit={handleRequestLink} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Student University Roll / Registration Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 2023-CS-042"
              value={rollNoInput}
              onChange={(e) => setRollNoInput(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Student Full Name
            </label>
            <input
              type="text"
              placeholder="e.g. Alex Chen"
              value={studentNameInput}
              onChange={(e) => setStudentNameInput(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Your Relationship to Student
            </label>
            <select
              value={relationshipInput}
              onChange={(e) => setRelationshipInput(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs cursor-pointer"
            >
              <option value="Father">{t("Father")}</option>
              <option value="Mother">{t("Mother")}</option>
              <option value="Guardian">{t("Legal Guardian")}</option>
            </select>
          </div>

          <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg text-[11px] text-purple-900 leading-relaxed">
            <strong>Security & FERPA Compliance:</strong> A parent must never self-link without verification. Submission will record a <code>parent_student_links</code> entry with status <code>pending</code> for Department Admin validation.
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button variant="outline" size="sm" onClick={() => setLinkModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Submit Link Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
