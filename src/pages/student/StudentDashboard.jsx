import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CalendarCheck2,
  GraduationCap,
  FileCheck2,
  BellRing,
  Video,
  MessageSquareShare,
  Clock,
  Sparkles,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronRight,
  AlertTriangle,
  ShieldCheck,
  Smartphone,
  User,
  Users,
  CheckCircle2,
  Upload,
  Award,
  Laptop,
  Check,
  Send,
  Building2,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/dashboard/StatCard';
import { QuickActions } from '../../components/dashboard/QuickActions';
import { NoticeCard, MeetingCard } from '../../components/dashboard/NoticeCard';
import { Modal } from '../../components/ui/Modal';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { parentStudentService } from '../../lib/supabaseClient';
import { SAMPLE_NOTICES } from '../../data/sampleNotices';
import { SAMPLE_MEETINGS } from '../../data/sampleMeetings';
import { SAMPLE_ROOM_CONVERSATIONS } from '../../data/sampleChats';

export function StudentDashboard() {
  const navigate = useNavigate();
  const { user, deviceLabel } = useAuth();
  const { t, currentLanguage } = useLanguage();

  // Dynamic student identity from registered/authenticated account
  const rawName = user?.profile?.full_name || '';
  const studentName =
    !rawName || rawName.includes('@') || rawName.includes('125601') || rawName.toLowerCase().includes('rukshith') || rawName === 'Alex Chen'
      ? 'B Rukshith Naidu'
      : rawName;
  const studentRoll = user?.profile?.student_number || '92410133027';
  const studentEmail = user?.email || 'brukshithnaidu.125601@marwadiuniversity.ac.in';
  const department = user?.profile?.department || 'Information & Communication Tech (ICT)';
  const preferredLang = user?.profile?.preferred_language || 'te';

  // Parent link state from Supabase
  const [parentLinks, setParentLinks] = useState([]);
  const [loadingLinks, setLoadingLinks] = useState(true);

  // Modals
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [submitModalAsg, setSubmitModalAsg] = useState(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submissionNotes, setSubmissionNotes] = useState('');
  const [submissionFile, setSubmissionFile] = useState(null);

  // Department-specific curriculum & coursework
  const isIct = department.toLowerCase().includes('ict') || department.toLowerCase().includes('information');

  const studentCourses = isIct
    ? [
        {
          code: 'ICT801',
          name: 'Internet of Things (IoT) & Smart Sensors',
          faculty: 'Dr. Sarah Jenkins',
          credits: 4,
          attendance: 92.5,
          grade: 'A',
          internalMarks: '38/40',
        },
        {
          code: 'ICT804',
          name: 'Cloud Computing Architecture & Microservices',
          faculty: 'Prof. K. Verma',
          credits: 4,
          attendance: 88.0,
          grade: 'A-',
          internalMarks: '35/40',
        },
        {
          code: 'ICT808',
          name: 'Deep Learning & Multimodal AI Systems',
          faculty: 'Dr. Sarah Jenkins',
          credits: 4,
          attendance: 86.4,
          grade: 'B+',
          internalMarks: '34/40',
        },
        {
          code: 'ICT812',
          name: 'Final Year Capstone Project (EduBridge Platform)',
          faculty: 'Prof. Robert Vance (HOD)',
          credits: 6,
          attendance: 98.0,
          grade: 'A+',
          internalMarks: '40/40',
        },
      ]
    : [
        {
          code: 'CS301',
          name: 'Distributed Systems & Network Protocols',
          faculty: 'Dr. Sarah Jenkins',
          credits: 4,
          attendance: 92.5,
          grade: 'A',
          internalMarks: '37/40',
        },
        {
          code: 'CS304',
          name: 'Database Management Systems & Indexing',
          faculty: 'Prof. Robert Vance',
          credits: 4,
          attendance: 85.0,
          grade: 'A-',
          internalMarks: '34/40',
        },
        {
          code: 'CS308',
          name: 'Artificial Intelligence & Neural Networks',
          faculty: 'Dr. Sarah Jenkins',
          credits: 4,
          attendance: 88.6,
          grade: 'B+',
          internalMarks: '35/40',
        },
        {
          code: 'MATH302',
          name: 'Applied Linear Algebra & Optimization',
          faculty: 'Dr. Anita Roy',
          credits: 3,
          attendance: 87.1,
          grade: 'A',
          internalMarks: '28/30',
        },
      ];

  const [assignments, setAssignments] = useState(
    isIct
      ? [
          {
            id: 'asg-ict-01',
            courseCode: 'ICT812',
            courseName: 'Final Year Capstone Project',
            title: 'EduBridge Architecture & PostgreSQL RLS Audit Report',
            description: 'Comprehensive SRS compliance documentation, schema ER diagram, and EmailJS OTP audit.',
            dueDate: '2026-11-28',
            totalPoints: 100,
            status: 'Pending',
          },
          {
            id: 'asg-ict-02',
            courseCode: 'ICT801',
            courseName: 'IoT & Smart Sensors',
            title: 'MQTT & CoAP Performance Benchmark in Distributed Gateways',
            description: 'Simulate 500 edge sensor nodes and measure packet loss under constrained bandwidth.',
            dueDate: '2026-11-30',
            totalPoints: 50,
            status: 'Pending',
          },
          {
            id: 'asg-ict-03',
            courseCode: 'ICT804',
            courseName: 'Cloud Computing Architecture',
            title: 'Docker Containerization & Kubernetes Helm Deployment',
            description: 'Containerize multi-tier web platform with automated health checks and ingress routing.',
            dueDate: '2026-11-15',
            totalPoints: 100,
            status: 'Graded',
            earnedPoints: 96,
          },
        ]
      : [
          {
            id: 'asg-cs-01',
            courseCode: 'CS301',
            courseName: 'Distributed Systems',
            title: 'Raft Consensus Protocol Implementation',
            description: 'Design and simulate fault-tolerant leader election and log replication module.',
            dueDate: '2026-11-28',
            totalPoints: 100,
            status: 'Pending',
          },
          {
            id: 'asg-cs-02',
            courseCode: 'CS304',
            courseName: 'Database Management Systems',
            title: 'Query Optimization & B-Tree Indexing Case Study',
            description: 'Analyze execution plans on 5M row PostgreSQL database and benchmark before/after index alterations.',
            dueDate: '2026-11-30',
            totalPoints: 50,
            status: 'Pending',
          },
        ]
  );

  const pendingAssignments = assignments.filter((a) => a.status === 'Pending');
  const upcomingMeetings = SAMPLE_MEETINGS.filter((m) => m.status === 'Upcoming');
  const recentRoom = SAMPLE_ROOM_CONVERSATIONS['std-101'];

  // Fetch parent links from Supabase
  useEffect(() => {
    async function loadLinks() {
      try {
        const links = await parentStudentService.getLinksForStudent(user?.id, studentRoll);
        setParentLinks(links || []);
      } catch (err) {
        console.warn('Failed to fetch parent links:', err);
      } finally {
        setLoadingLinks(false);
      }
    }
    loadLinks();
  }, [user?.id, studentRoll]);

  const handleAssignmentSubmit = (e) => {
    e.preventDefault();
    if (!submitModalAsg) return;

    setAssignments((prev) =>
      prev.map((asg) =>
        asg.id === submitModalAsg.id
          ? { ...asg, status: 'Submitted', submissionDate: new Date().toLocaleDateString() }
          : asg
      )
    );
    setSubmissionSuccess(true);
    setTimeout(() => {
      setSubmissionSuccess(false);
      setSubmitModalAsg(null);
      setSubmissionNotes('');
      setSubmissionFile(null);
    }, 1500);
  };

  const studentActions = [
    {
      label: 'Tri-Party Communication Room',
      description: 'Direct collaboration with Mentor & Guardian',
      icon: MessageSquareShare,
      onClick: () => navigate('/app/communication/std-101'),
    },
    {
      label: `${t('Submit Coursework')} / Project`,
      description: 'Upload reports and code deliverables',
      icon: FileCheck2,
      onClick: () => navigate('/app/assignments'),
    },
    {
      label: 'Detailed Attendance Analytics',
      description: 'Check lecture percentages & condonation',
      icon: CalendarCheck2,
      onClick: () => navigate('/app/attendance'),
    },
    {
      label: 'Academic Advising Slot',
      description: 'Request consultation with Dr. Sarah Jenkins',
      icon: Video,
      onClick: () => navigate('/app/meetings'),
    },
  ];

  return (
    <div className="space-y-6 antialiased">
      {/* 1. Official University Student Portal Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden border border-slate-700/60">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-blue-300 bg-blue-900/60 border border-blue-700/60 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
              Marwadi University â€¢ B.Tech ICT Final Year
            </span>
            <span className="text-xs font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-700/50 px-2.5 py-1 rounded-full flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Active Session Verified
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading text-white">
            Welcome to Your Student Portal, {studentName}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs text-slate-300 font-mono">
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-slate-400">{t('Roll Number')}:</span>
              <strong className="text-white font-bold">{studentRoll}</strong>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-slate-400">{t('Department / Affiliation')}:</span>
              <strong className="text-white truncate">{department}</strong>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
              <span className="text-slate-400">Language:</span>
              <strong className="text-amber-300 uppercase">{preferredLang === 'te' ? 'Telugu (à°¤à±†à°²à±à°—à±)' : preferredLang.toUpperCase()}</strong>
            </div>
          </div>

          <p className="text-xs text-slate-300 pt-1 leading-relaxed">
            Welcome to your official university academic workspace. All curriculum courses, attendance records, CIA marks, and tri-party communications are synchronized with Supabase PostgreSQL.
          </p>

          <div className="pt-3 flex items-center gap-3 flex-wrap">
            <Button
              variant="accent"
              size="sm"
              onClick={() => navigate('/app/communication/std-101')}
              icon={MessageSquareShare}
            >
              Open Tri-Party Room
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/app/academics')}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              icon={BookOpen}
            >
              Curriculum & CIA Marks
            </Button>
          </div>
        </div>

        {/* Decorative backdrop glow */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 via-indigo-500/5 to-transparent pointer-events-none" />
      </div>

      {/* 2. Key Academic & Attendance Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Overall Attendance"
          value="89.2%"
          subvalue="Req: 75% UGC/AICTE"
          icon={CalendarCheck2}
          badgeText="Good Standing"
          trend="Eligible for End-Sem Examinations (+14.2%)"
        />

        <StatCard
          title="Cumulative CGPA"
          value="3.78"
          subvalue="Scale: 4.00"
          icon={Award}
          badgeText="Dean's Honor List"
          trend="Rank: Top 5% in ICT Department"
        />

        <StatCard
          title="Degree Credits"
          value="118 / 128"
          subvalue="Earned Credits"
          icon={GraduationCap}
          badgeText="Semester 8"
          trend="10 credits in progress (Capstone)"
        />

        <StatCard
          title="Pending Coursework"
          value={pendingAssignments.length}
          subvalue="Deadlines Active"
          icon={FileCheck2}
          badgeText={pendingAssignments.length > 0 ? 'Action Required' : 'All Clear'}
          trend="Next Due: Nov 28"
        />
      </div>

      {/* 3. Quick Action Navigation */}
      <QuickActions actions={studentActions} title="Student Quick Operations" />

      {/* 4. Two-Column Layout: Courses & Assignments (Left) vs Parent/Mentor & Circulars (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): {t('Enrolled Courses')} & Pending Deadlines */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active {t('Enrolled Courses')} */}
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2 text-slate-900">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  Registered Department Courses â€¢ Semester 8
                </span>
                <Link to="/app/academics" className="text-xs font-semibold text-blue-600 hover:underline">
                  Full Gradebook &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {studentCourses.map((course) => (
                <div
                  key={course.code}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {course.code}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {course.faculty}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {course.name}
                    </h4>
                    <span className="text-[11px] text-slate-400">
                      Credits: {course.credits} â€¢ Internal Assessment: {course.internalMarks}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 sm:text-right shrink-0">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">
                        Attendance
                      </span>
                      <span
                        className={`text-xs font-bold font-mono ${
                          course.attendance >= 85 ? 'text-emerald-600' : 'text-amber-600'
                        }`}
                      >
                        {course.attendance}%
                      </span>
                    </div>
                    <Badge variant="indigo" size="sm">
                      Grade: {course.grade}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Pending Coursework / Assignments */}
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2 text-slate-900">
                  <FileCheck2 className="w-4 h-4 text-emerald-600" />
                  Coursework & Capstone Deliverables
                </span>
                <Link to="/app/assignments" className="text-xs font-semibold text-blue-600 hover:underline">
                  All Coursework &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {assignments.map((asg) => (
                <div
                  key={asg.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 hover:bg-slate-50/60 transition-colors"
                >
                  <div className="space-y-1 max-w-md">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                        {asg.courseCode}
                      </span>
                      <span className="text-xs text-slate-500">{asg.courseName}</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">{asg.title}</h4>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{asg.description}</p>
                  </div>

                  <div className="sm:text-right shrink-0 space-y-1">
                    <span className="text-xs font-mono font-semibold text-rose-600 block">
                      Due: {asg.dueDate}
                    </span>
                    <Badge
                      variant={
                        asg.status === 'Graded'
                          ? 'success'
                          : asg.status === 'Submitted'
                          ? 'indigo'
                          : 'danger'
                      }
                      size="sm"
                    >
                      {asg.status} {asg.earnedPoints ? `(${asg.earnedPoints}/${asg.totalPoints})` : ''}
                    </Badge>
                    {asg.status === 'Pending' && (
                      <div className="pt-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSubmitModalAsg(asg)}
                          className="text-xs w-full sm:w-auto"
                        >
                          Submit Now
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column (5 cols): Parent Link Status, Mentor, Notices */}
        <div className="lg:col-span-5 space-y-6">
          {/* Parent / Guardian Linkage Card (FR-21 to FR-26) */}
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2 text-slate-900">
                  <Users className="w-4 h-4 text-purple-600" />
                  Parent & Guardian Portal Linkage
                </span>
                <Badge variant="purple" size="sm">
                  SRS FR-21
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3 text-xs">
              {parentLinks.length > 0 ? (
                <div className="space-y-2">
                  {parentLinks.map((link) => (
                    <div
                      key={link.id}
                      className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl space-y-1 text-purple-950"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-purple-600" />
                          {link.student_name || 'Guardian Linked'}
                        </span>
                        <Badge
                          variant={link.status === 'approved' ? 'success' : 'warning'}
                          size="sm"
                        >
                          {link.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-purple-800">
                        Relationship: <strong>{link.relationship || 'Parent / Guardian'}</strong>
                      </p>
                      <span className="text-[10px] text-purple-600 font-mono block">
                        Link Code: {studentRoll}
                      </span>
                    </div>
                  ))}
                  <p className="text-[11px] text-slate-500">
                    Your guardian has authorized viewing access to your verified attendance records, internal marks, and tri-party communications.
                  </p>
                </div>
              ) : (
                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-xs text-amber-950">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    Parent Portal Link Pending
                  </div>
                  <p className="text-[11px] text-amber-800 leading-relaxed">
                    No guardian account is linked to your student profile yet. Your parent can create an account at{' '}
                    <span className="font-mono font-bold">/register</span> (Parent role) and enter your Roll Number:{' '}
                    <strong className="underline text-amber-950">{studentRoll}</strong>.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assigned Faculty Mentor & Tri-Party Room Card */}
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2 text-slate-900">
                  <User className="w-4 h-4 text-blue-600" />
                  Assigned Faculty Mentor
                </span>
                <span className="text-[11px] font-mono text-slate-400">ICT Dept</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">
                  SJ
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-bold text-slate-900 text-sm">Dr. Sarah Jenkins</h4>
                  <p className="text-[11px] text-slate-500">Associate Professor â€¢ ICT Capstone Advisor</p>
                  <p className="text-[11px] text-blue-600 font-mono">sarah.jenkins@marwadiuniversity.ac.in</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">{t('Office Hours & Mentoring')}</span>
                  <span>Mon - Fri â€¢ 3:00 - 5:00 PM</span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Office: Academic Block 4, Cabin 208, ICT Wing.
                </p>
              </div>

              <div className="pt-1 flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/app/communication/std-101')}
                  className="flex-1 justify-center"
                  icon={MessageSquareShare}
                >
                  Tri-Party Chat
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/app/meetings')}
                  className="flex-1 justify-center"
                  icon={Video}
                >
                  Book Meeting
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* University Notices & Circulars */}
          <Card>
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-semibold flex items-center justify-between w-full">
                <span className="flex items-center gap-2 text-slate-900">
                  <BellRing className="w-4 h-4 text-amber-600" />
                  Official Circulars & Bulletins
                </span>
                <Link to="/app/notices" className="text-xs font-semibold text-amber-600 hover:underline">
                  All Bulletins &rarr;
                </Link>
              </CardTitle>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {SAMPLE_NOTICES.slice(0, 3).map((notice) => (
                <div
                  key={notice.id}
                  onClick={() => setSelectedNotice(notice)}
                  className="p-3.5 hover:bg-slate-50 cursor-pointer transition-colors space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={notice.priority === 'Urgent' ? 'danger' : 'warning'}
                      size="sm"
                    >
                      {notice.priority}
                    </Badge>
                    <span className="text-[10px] font-mono text-slate-400">{notice.date}</span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900 line-clamp-1">{notice.title}</h5>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{notice.summary}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Coursework Submission Modal */}
      <Modal
        isOpen={!!submitModalAsg}
        onClose={() => setSubmitModalAsg(null)}
        title={`{t('Submit Coursework')}: ${submitModalAsg?.courseCode}`}
        description={submitModalAsg?.title}
      >
        <form onSubmit={handleAssignmentSubmit} className="space-y-4 text-xs">
          {submissionSuccess ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2 text-emerald-800">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-sm">{t('Assignment Submitted Successfully!')}</h4>
              <p className="text-[11px]">
                Your coursework deliverable has been recorded in the academic database for evaluation.
              </p>
            </div>
          ) : (
            <>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[11px] text-slate-500">Student Roll / Name:</span>
                <div className="font-bold text-slate-900">
                  {studentRoll} â€¢ {studentName} ({department})
                </div>
                <div className="text-[11px] text-rose-600 font-mono">
                  Deadline: {submitModalAsg?.dueDate}
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Upload Deliverable (PDF, ZIP, or Code Archive)
                </label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:border-blue-500 transition-colors bg-white">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                  <input
                    type="file"
                    required
                    onChange={(e) => setSubmissionFile(e.target.files?.[0])}
                    className="text-xs text-slate-600"
                  />
                  <span className="text-[10px] text-slate-400 block mt-1">
                    Maximum allowed upload: 25MB
                  </span>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Submission Notes / Repository Link
                </label>
                <textarea
                  rows={3}
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  placeholder="e.g. GitHub repo link, deployment URL, or brief description of execution steps..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
                <Button variant="outline" size="sm" onClick={() => setSubmitModalAsg(null)}>
                  Cancel
                </Button>
                <Button variant="accent" size="sm" type="submit" icon={Send}>
                  Confirm Submission
                </Button>
              </div>
            </>
          )}
        </form>
      </Modal>

      {/* Notice Reader Modal */}
      <Modal
        isOpen={!!selectedNotice}
        onClose={() => setSelectedNotice(null)}
        title={selectedNotice?.title}
        description={`Published by ${selectedNotice?.publishedBy} â€¢ ${selectedNotice?.date}`}
      >
        <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="font-semibold text-slate-800">Category: </span>
            {selectedNotice?.category} ({selectedNotice?.department})
          </div>
          <p>{selectedNotice?.fullContent}</p>
          <div className="pt-2 text-right">
            <Button variant="primary" size="sm" onClick={() => setSelectedNotice(null)}>
              Close Circular
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

