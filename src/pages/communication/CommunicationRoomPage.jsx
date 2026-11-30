import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Users,
  Video,
  Info,
  CalendarPlus,
  ShieldCheck,
  ChevronDown,
  ArrowLeft,
  Sparkles,
  BookOpen,
  GraduationCap,
  MessageSquare,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { MessageList } from '../../components/communication/MessageList';
import { MessageComposer } from '../../components/communication/MessageComposer';
import { AcademicContextSidebar } from '../../components/communication/AcademicContextSidebar';
import { ContextualGuidePanel } from '../../components/communication/ContextualGuidePanel';
import { SAMPLE_STUDENTS } from '../../data/sampleStudents';
import { SAMPLE_ROOM_CONVERSATIONS } from '../../data/sampleChats';
import { getRoomMessages, addRoomMessage } from '../../lib/communicationStore';
import { useLanguage } from '../../context/LanguageContext';
import { useRole } from '../../context/RoleContext';
import { useAuth } from '../../context/AuthContext';

export function CommunicationRoomPage() {
  const { studentId = 'std-101' } = useParams();
  const navigate = useNavigate();
  const { currentLanguage } = useLanguage();
  const { currentRole } = useRole();
  const { user } = useAuth();

  // Find student and conversation
  const rawStudent =
    SAMPLE_STUDENTS.find((s) => s.id === studentId) || SAMPLE_STUDENTS[0];

  const student =
    user?.role === 'student'
      ? {
          ...rawStudent,
          name: user.profile?.full_name || rawStudent.name,
          rollNo: user.profile?.student_number || rawStudent.rollNo,
          email: user.email || rawStudent.email,
          program: user.profile?.department ? `B.Tech ${user.profile.department}` : rawStudent.program,
        }
      : rawStudent;

  const [messages, setMessages] = useState(() => getRoomMessages(student.id));

  // Sync messages across all 4 roles (Student, Teacher, Parent, Admin) & tabs with 1 week retention
  useEffect(() => {
    setMessages(getRoomMessages(student.id));

    const handleSync = (e) => {
      if (!e.detail || e.detail.studentId === student.id) {
        setMessages(getRoomMessages(student.id));
      }
    };

    const handleStorage = (e) => {
      if (e.key === `edubridge_room_messages_${student.id}`) {
        setMessages(getRoomMessages(student.id));
      }
    };

    window.addEventListener('edubridge_new_message', handleSync);
    window.addEventListener('edubridge_update_message', handleSync);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('edubridge_new_message', handleSync);
      window.removeEventListener('edubridge_update_message', handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, [student.id]);
  const [activeRightTab, setActiveRightTab] = useState('academic'); // 'academic' | 'guide'
  const [roomInfoModalOpen, setRoomInfoModalOpen] = useState(false);
  const [scheduleMeetingModalOpen, setScheduleMeetingModalOpen] = useState(false);

  // Handle new message from composer
  const handleSendMessage = (newMsg) => {
    addRoomMessage(student.id, newMsg);
    setMessages(getRoomMessages(student.id));
  };

  return (
    <div className="space-y-4">
      {/* Back and Student Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
          <Link
            to={currentRole.path}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 font-heading">
                {student.name}’s Communication Room
              </h2>
              <Badge variant="indigo" size="sm">
                Tri-Party
              </Badge>
            </div>
            <p className="text-[11px] text-slate-500">
              Roll #{student.rollNo} • {student.program}
            </p>
          </div>
        </div>

        {/* Switch student demonstration room */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-medium hidden sm:inline">
            Switch Demo Student:
          </span>
          <select
            value={student.id}
            onChange={(e) => navigate(`/app/communication/${e.target.value}`)}
            className="text-xs py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            {SAMPLE_STUDENTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.rollNo})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Room Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
        {/* Room Header Banner */}
        <div className="p-4 sm:px-6 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                Active Tri-Party Session
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-blue-300 font-medium">
                Simultaneous Translation Active ({currentLanguage.name})
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-300 pt-1 flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Teacher: <strong>{student.advisor}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                Student: <strong>{student.name}</strong>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                Parent: <strong>{student.parentName}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setRoomInfoModalOpen(true)}
              className="bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 text-xs"
              icon={Info}
            >
              Room Policy
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => setScheduleMeetingModalOpen(true)}
              icon={Video}
            >
              Schedule Tri-Party Meeting
            </Button>
          </div>
        </div>

        {/* Workspace Body: Split View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {/* Left/Middle Column: Conversation Stream & Composer (7 or 8 cols) */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/30">
            {/* Conversation Feed */}
            <div className="flex-1 overflow-y-auto max-h-[500px]">
              <MessageList
                messages={messages}
                activeLanguageCode={currentLanguage.code}
                studentId={student.id}
              />
            </div>

            {/* Interactive Composer */}
            <MessageComposer onSendMessage={handleSendMessage} />
          </div>

          {/* Right Column: Context Panels (Academic Context & Guide Center) */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col bg-slate-50/70 p-4">
            {/* Tab switch for Academic Context vs Guide Center */}
            <div className="flex items-center gap-2 p-1 bg-slate-200/80 rounded-xl mb-4">
              <button
                type="button"
                onClick={() => setActiveRightTab('academic')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRightTab === 'academic'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Academic Context
              </button>
              <button
                type="button"
                onClick={() => setActiveRightTab('guide')}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeRightTab === 'guide'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Guide Wiki
              </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
              {activeRightTab === 'academic' ? (
                <AcademicContextSidebar student={student} />
              ) : (
                <ContextualGuidePanel
                  onInsertSnippet={(snippet) => {
                    handleSendMessage({
                      id: `msg-${Date.now()}`,
                      senderId: currentRole.user.id || 'usr-active',
                      senderName: currentRole.name,
                      senderRole: currentRole.label.split('/')[0].trim(),
                      timestamp: 'Just now',
                      originalLanguage: currentLanguage.code,
                      originalText: `Referencing University Guideline: "${snippet}" - Please review the official procedure.`,
                      translations: {
                        en: `Referencing University Guideline: "${snippet}" - Please review the official procedure.`,
                        es: `Haciendo referencia a la pauta universitaria: "${snippet}" - Por favor revise el procedimiento oficial.`,
                      },
                      hasAttachment: false,
                    });
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Room Policy Information Modal */}
      <Modal
        isOpen={roomInfoModalOpen}
        onClose={() => setRoomInfoModalOpen(false)}
        title="EduBridge Tri-Party Communication Room Policy"
        description="Academic transparency and multilingual communication guidelines."
      >
        <div className="space-y-3 text-xs text-slate-700">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-900">
            <strong>Room Architecture:</strong> This private room binds <strong>{student.advisor}</strong> (Teacher), <strong>{student.name}</strong> (Student), and <strong>{student.parentName}</strong> (Parent). All academic guidance and notices shared here are recorded for transparency.
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-slate-900">Key Features:</h5>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Automatic translation into each participant's preferred native language.</li>
              <li>Academic transcript and live attendance context visible to all parties.</li>
              <li>Official university dispute and grievance escalation channel.</li>
              <li>Direct 1-click video conference scheduling with verified meeting links.</li>
            </ul>
          </div>
          <div className="pt-2 text-right">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setRoomInfoModalOpen(false)}
            >
              Understood
            </Button>
          </div>
        </div>
      </Modal>

      {/* Schedule Meeting Modal */}
      <Modal
        isOpen={scheduleMeetingModalOpen}
        onClose={() => setScheduleMeetingModalOpen(false)}
        title="Schedule Tri-Party Conference"
        description={`Coordinate a meeting with ${student.advisor}, ${student.name}, and ${student.parentName}.`}
      >
        <div className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Conference Agenda
            </label>
            <input
              type="text"
              defaultValue={`Semester 6 Progress & Project Evaluation (${student.name})`}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Date</label>
              <input
                type="date"
                defaultValue="2026-10-22"
                className="w-full p-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Time Slot</label>
              <input
                type="text"
                defaultValue="15:30 - 16:00"
                className="w-full p-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Language Assistance
            </label>
            <input
              type="text"
              defaultValue="Spanish Translation Enabled"
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-[11px]">
            <strong>Demo Action:</strong> Submitting will simulate scheduling. In production, this synchronizes Google Calendar / Outlook and creates an encrypted room link.
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setScheduleMeetingModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                alert('Demonstration: Meeting invitation dispatched to student, teacher, and parent calendars!');
                setScheduleMeetingModalOpen(false);
              }}
            >
              Confirm Conference
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
