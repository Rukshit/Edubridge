import React, { useState } from 'react';
import {
  Video,
  CalendarPlus,
  Clock,
  Users,
  CheckCircle2,
  Calendar,
  Globe,
  Plus,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Modal } from '../../components/ui/Modal';
import { SAMPLE_MEETINGS } from '../../data/sampleMeetings';
import { SAMPLE_STUDENTS } from '../../data/sampleStudents';
import { useLanguage } from '../../context/LanguageContext';

export function MeetingsPage() {
  const { t } = useLanguage();
  const [meetings, setMeetings] = useState(SAMPLE_MEETINGS);
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('2026-10-24');
  const [newTime, setNewTime] = useState('16:00 - 16:30');
  const [newLang, setNewLang] = useState('Spanish Translation Enabled');
  const [newStudentId, setNewStudentId] = useState('std-101');

  const filtered = meetings.filter((m) => m.status === activeTab);

  const tabs = [
    {
      id: 'Upcoming',
      label: 'Upcoming Conferences',
      badge: meetings.filter((m) => m.status === 'Upcoming').length,
    },
    {
      id: 'Completed',
      label: 'Past Conferences',
      badge: meetings.filter((m) => m.status === 'Completed').length,
    },
  ];

  const handleCreateMeeting = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const studentObj =
      SAMPLE_STUDENTS.find((s) => s.id === newStudentId) || SAMPLE_STUDENTS[0];

    const created = {
      id: `mtg-${Date.now()}`,
      title: newTitle.trim(),
      type: 'Tri-Party Parent–Teacher–Student Conference',
      studentId: studentObj.id,
      studentName: studentObj.name,
      teacherId: 'tch-201',
      teacherName: studentObj.advisor,
      parentId: studentObj.parentId,
      parentName: studentObj.parentName,
      date: newDate,
      time: newTime,
      status: 'Upcoming',
      mode: 'Video Conference (EduBridge Meet)',
      agenda: 'Mid-term academic review and language assisted guidance consultation.',
      languageAssistance: newLang,
    };

    setMeetings([created, ...meetings]);
    setScheduleModalOpen(false);
    setNewTitle('');
    alert('Demonstration: Meeting invitation dispatched to calendar and synced with Tri-Party Room.');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Parent–Teacher–Student Academic Conferences
            </h2>
            <Badge variant="indigo" size="sm">
              Tri-Party Advising
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Coordinate video or in-person mentorship sessions with real-time multilingual interpretation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="accent"
            size="sm"
            onClick={() => setScheduleModalOpen(true)}
            icon={Plus}
          >
            Schedule New Conference
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white p-3 rounded-xl border border-slate-200">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      {/* Meetings List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
            No conferences found in this section.
          </div>
        ) : (
          filtered.map((mtg) => (
            <Card key={mtg.id} className="p-5 border-l-4 border-l-blue-600">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="indigo" size="sm">
                      {mtg.type}
                    </Badge>
                    <span className="text-xs font-mono font-bold text-slate-800">
                      {mtg.date} • {mtg.time}
                    </span>
                    <Badge
                      variant={mtg.status === 'Upcoming' ? 'success' : 'default'}
                      size="sm"
                    >
                      {mtg.status}
                    </Badge>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {mtg.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {mtg.agenda}
                  </p>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center gap-4 flex-wrap text-slate-700">
                    <span>
                      <strong>Teacher:</strong> {mtg.teacherName}
                    </span>
                    <span>•</span>
                    <span>
                      <strong>Student:</strong> {mtg.studentName}
                    </span>
                    <span>•</span>
                    <span>
                      <strong>Parent:</strong> {mtg.parentName}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right flex flex-col justify-between pt-2 md:pt-0">
                  <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block mb-3">
                    {mtg.languageAssistance}
                  </span>

                  <div>
                    {mtg.status === 'Upcoming' ? (
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() =>
                          alert(`Demonstration: Connecting to video meeting room for ${mtg.title}`)
                        }
                        icon={Video}
                      >
                        Join Video Call
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => alert('Demonstration: Viewing archived meeting transcript & notes.')}
                      >
                        View Minutes
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Schedule Conference Dialog */}
      <Modal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        title="Schedule Tri-Party Academic Conference"
        description="Book a dedicated advising slot with faculty advisor, student, and parent."
      >
        <form onSubmit={handleCreateMeeting} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Student Profile
            </label>
            <select
              value={newStudentId}
              onChange={(e) => setNewStudentId(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            >
              {SAMPLE_STUDENTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.rollNo}) — Parent: {s.parentName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Conference Agenda Title
            </label>
            <input
              type="text"
              required
              placeholder="e.g. End-Term Project Review & Attendance Discussion"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Date
              </label>
              <input
                type="date"
                required
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Time Slot
              </label>
              <input
                type="text"
                required
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Multilingual Assistance Mode
            </label>
            <select
              value={newLang}
              onChange={(e) => setNewLang(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            >
              <option value="Spanish Translation Enabled">Spanish Translation Enabled</option>
              <option value="Hindi Translation Enabled">Hindi Translation Enabled</option>
              <option value="French Translation Enabled">French Translation Enabled</option>
              <option value="Mandarin Translation Enabled">Mandarin Translation Enabled</option>
              <option value="Standard English Only">Standard English Only</option>
            </select>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-900">
            <strong>Demonstration Action:</strong> In production, automated email calendar invites with WebRTC join links are dispatched to all three participants.
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setScheduleModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Confirm Conference
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
