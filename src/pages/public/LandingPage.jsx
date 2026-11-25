import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  MessageSquareShare,
  Globe,
  BookOpenCheck,
  Video,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle2,
  CalendarCheck2,
  FileCheck2,
  ChevronRight,
  ExternalLink,
  Languages,
  Clock,
  Layers,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { useRole } from '../../context/RoleContext';

export function LandingPage() {
  const navigate = useNavigate();
  const { setRole, allRoles } = useRole();
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const handleLaunchRole = (roleKey) => {
    navigate('/login');
  };

  const featureCards = [
    {
      icon: Languages,
      title: 'Multilingual Communication',
      tag: 'Language Barrier Removal',
      description:
        'Bridge diverse language backgrounds with instant side-by-side message translation so families and faculty converse comfortably in their native language.',
    },
    {
      icon: MessageSquareShare,
      title: 'Student-Specific Rooms',
      tag: 'Tri-Party Synergy',
      description:
        'Private channels linking the student, their assigned academic mentor, and linked guardian in a shared context with course records and guidance.',
    },
    {
      icon: CalendarCheck2,
      title: 'Academic Progress Tracking',
      tag: 'Transparent Standing',
      description:
        'Real-time lecture attendance metrics, 75% condonation compliance warnings, assignment grades, and continuous internal assessments.',
    },
    {
      icon: BookOpenCheck,
      title: 'Contextual Guide Center',
      tag: 'Institutional Rules',
      description:
        'Instant searchable access to university statutes, medical excuse protocols, exam hall ticket eligibility, and grading policies.',
    },
    {
      icon: Video,
      title: 'Meeting Coordination',
      tag: 'Simultaneous Advising',
      description:
        'Schedule and conduct tri-party conferences with built-in agenda templates, calendar syncing, and simultaneous interpretation modes.',
    },
    {
      icon: ShieldCheck,
      title: 'Role-Based Workspaces',
      tag: 'FERPA & Privacy Aware',
      description:
        'Dedicated functional views tailored for students, faculty mentors, parents, and department administrators with strict permission boundaries.',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Connect University Profile',
      desc: 'Students, faculty, and linked parents receive verified credentials to access their institutional academic records.',
    },
    {
      step: '02',
      title: 'Communicate in Preferred Language',
      desc: 'Participants write messages naturally. EduBridge dynamically generates bilingual translations and policy snippets.',
    },
    {
      step: '03',
      title: 'Coordinate Support & Meetings',
      desc: 'Schedule tri-party progress reviews, resolve attendance condonations, and ensure timely graduation pathways.',
    },
  ];

  const roleBenefits = [
    {
      role: 'Students',
      tag: 'Academic Agency',
      points: [
        'Direct advisory line to assigned faculty mentor',
        'Transparent attendance tracking (>75% rule)',
        'Centralized coursework and exam hall tickets',
      ],
      path: '/app/student',
      roleKey: 'STUDENT',
      color: 'border-blue-500',
    },
    {
      role: 'Faculty Mentors',
      tag: 'High-Touch Mentorship',
      points: [
        'Mentee roster with automatic risk level flags',
        'Direct tri-party communication without sharing personal numbers',
        'Quick attendance marking and assessment feedback',
      ],
      path: '/app/teacher',
      roleKey: 'TEACHER',
      color: 'border-emerald-500',
    },
    {
      role: 'Parents & Families',
      tag: 'Zero Language Barrier',
      points: [
        'Messages translated into native language automatically',
        'Clear visibility of student attendance and standing',
        'Seamless booking for parent–teacher review conferences',
      ],
      path: '/app/parent',
      roleKey: 'PARENT',
      color: 'border-purple-500',
    },
    {
      role: 'University Administrators',
      tag: 'Campus Governance',
      points: [
        'Department-wide retention and attendance metrics',
        'Audit trails for academic appeals and condonations',
        'Official circular broadcasts with read confirmations',
      ],
      path: '/app/admin',
      roleKey: 'ADMIN',
      color: 'border-amber-500',
    },
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section id="overview" className="pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>EduBridge University Communication Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1] font-heading">
            One Campus. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900">
              Every Voice Connected.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Bring students, teachers, and parents together through multilingual communication, academic insights, personalized guidance, and coordinated meetings—all in one secure platform.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              variant="accent"
              size="lg"
              onClick={() => navigate('/register')}
              icon={ArrowRight}
              iconPosition="right"
              className="w-full sm:w-auto shadow-md"
            >
              Get Started
            </Button>
            <a href="#features">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Features
              </Button>
            </a>
          </div>

          <div className="pt-2 flex items-center justify-center gap-6 text-xs text-slate-500 font-mono flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Multilingual Support
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Tri-Party Communication
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Academic Context Sync
            </span>
          </div>
        </div>

        {/* Polished Interactive Application Dashboard Preview (React + CSS, not stock photo) */}
        <div className="mt-12 sm:mt-16 rounded-2xl border border-slate-300/80 bg-slate-900 p-2 sm:p-4 shadow-2xl overflow-hidden max-w-5xl mx-auto ring-1 ring-slate-900/10">
          {/* Simulated Browser Chrome */}
          <div className="flex items-center justify-between pb-3 px-3 border-b border-slate-800 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">
                https://edubridge.university.demo/app/communication/std-101
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-blue-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Demonstration Preview
            </div>
          </div>

          {/* Simulated Interface Grid */}
          <div className="bg-slate-50 rounded-xl p-4 sm:p-6 text-slate-900 mt-2 grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
            {/* Left Mock Sidebar */}
            <div className="hidden md:flex md:col-span-3 flex-col space-y-2 border-r border-slate-200 pr-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
                <div className="w-6 h-6 rounded bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  EB
                </div>
                <span className="font-bold text-slate-900 text-sm">EduBridge Hub</span>
              </div>
              <div className="p-2 rounded-lg bg-blue-600 text-white font-medium flex items-center gap-2">
                <MessageSquareShare className="w-3.5 h-3.5" /> Tri-Party Room
              </div>
              <div className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center gap-2">
                <CalendarCheck2 className="w-3.5 h-3.5" /> Attendance (88.4%)
              </div>
              <div className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5" /> Gradebook (GPA 3.72)
              </div>
              <div className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 flex items-center gap-2">
                <BookOpenCheck className="w-3.5 h-3.5" /> Guide Center
              </div>
            </div>

            {/* Middle Mock Conversation */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div>
                  <span className="font-bold text-slate-900 block">
                    Alex Chen (Roll #2023-CS-042)
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Participants: Dr. Sarah Jenkins (Teacher) • David Chen (Parent)
                  </span>
                </div>
                <Badge variant="indigo" size="sm">
                  Tri-Party
                </Badge>
              </div>

              {/* Message 1: Teacher */}
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] space-y-1">
                <div className="flex justify-between font-bold text-emerald-900">
                  <span>Dr. Sarah Jenkins (Teacher)</span>
                  <span className="font-mono text-emerald-600 text-[10px]">14:15</span>
                </div>
                <p className="text-slate-700">
                  "Hello Mr. Chen and Alex. Alex is performing solidly at 88.4% attendance and scored well on the midterm quiz."
                </p>
                <div className="text-[10px] text-emerald-700 font-mono pt-1">
                  🌐 Auto-translated to Spanish for Guardian
                </div>
              </div>

              {/* Message 2: Parent */}
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-[11px] space-y-1">
                <div className="flex justify-between font-bold text-purple-900">
                  <span>David Chen (Parent)</span>
                  <span className="font-mono text-purple-600 text-[10px]">16:40</span>
                </div>
                <p className="text-slate-700">
                  "Muchas gracias, Dra. Jenkins. Nos alegra mucho saberlo. ¿Alex necesita material adicional para el laboratorio?"
                </p>
                <div className="p-1.5 bg-white rounded border border-purple-100 text-[10px] text-purple-800">
                  <strong>English:</strong> "Thank you very much, Dr. Jenkins. We are glad to hear this. Does Alex need extra lab materials?"
                </div>
              </div>

              {/* Composer */}
              <div className="p-2 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
                <span className="text-slate-400 text-[11px]">Type message... (Simulated translation ready)</span>
                <span className="px-2 py-1 bg-blue-600 text-white rounded text-[10px] font-bold">
                  Send
                </span>
              </div>
            </div>

            {/* Right Mock Academic Context */}
            <div className="md:col-span-3 space-y-3 bg-white p-3 rounded-xl border border-slate-200">
              <span className="font-mono text-[10px] font-bold uppercase text-slate-400 block">
                Academic Context
              </span>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Current Attendance</span>
                <span className="text-lg font-bold text-emerald-600 font-mono">88.4%</span>
                <span className="text-[10px] text-slate-400 block">&gt; 75% required</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Cumulative GPA</span>
                <span className="text-lg font-bold text-slate-900 font-mono">3.72</span>
                <span className="text-[10px] text-blue-600 block">Dean's List</span>
              </div>
              <div className="p-2 rounded bg-amber-50 border border-amber-200 text-[10px] text-amber-900">
                Next: Tri-Party Conference on Oct 22 (15:30)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / VALUE SECTION */}
      <section className="bg-slate-100/60 py-16 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-bold">
              Core Mission & Focus
            </h2>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 font-heading">
              Purpose-Built for University Academic Transparency
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              EduBridge addresses the real challenges universities face when coordinating guidance across language barriers and administrative silos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                1
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                Better Academic Communication
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect mentors, students, and families in one persistent channel rather than scattered emails and fragmented chat groups.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                2
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                Language Accessibility
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Empower international and non-native English speaking parents to actively participate without relying on student translation.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                3
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                Student-Centered Support
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Proactive attendance threshold warnings (75% rule) and academic guidance before midterms and exam hall ticket cutoffs.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                4
              </div>
              <h4 className="font-bold text-sm text-slate-900">
                Coordinated Parent–Teacher Reviews
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seamless scheduling for tri-party review conferences with clear meeting agendas and integrated video rooms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="indigo" size="sm">
            Core Platform Capabilities
          </Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 font-heading">
            Enterprise Architecture for Academic Support
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Every feature is designed around student retention, academic transparency, and accessible communication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <Card key={idx} hover className="p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
                  <Icon className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-[10px] font-mono uppercase font-bold text-blue-600">
                  {feat.tag}
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {feat.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feat.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono font-medium text-blue-400 uppercase tracking-wider">
              Intended Platform Workflow
            </span>
            <h2 className="text-3xl font-extrabold mt-2 font-heading">
              How EduBridge Connects Your Campus
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              A straightforward three-step model designed to integrate smoothly with institutional systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {workflowSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-slate-800/60 border border-slate-700/60 p-6 rounded-2xl space-y-3 relative"
              >
                <span className="text-3xl font-black font-mono text-blue-400/40 block">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. USER ROLES */}
      <section id="roles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="default" size="sm">
            Audience Segments
          </Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 font-heading">
            Tailored Experiences Across University Roles
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Select any persona below to launch their demonstration viewport.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roleBenefits.map((item, idx) => (
            <Card
              key={idx}
              className={`p-5 flex flex-col justify-between border-t-4 ${item.color}`}
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">
                  {item.tag}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {item.role}
                </h3>
                <ul className="space-y-2 text-xs text-slate-600">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLaunchRole(item.roleKey)}
                  className="w-full justify-center"
                >
                  Explore {item.role} View &rarr;
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. FINAL CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl border border-slate-800">
          <Badge variant="indigo" size="md">
            Stage 1 Demonstration Ready
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading max-w-xl mx-auto leading-tight">
            Experience the Future of Academic Communication
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            Test the live student dashboards, tri-party translation rooms, attendance tracking, and faculty advising workflows right in your browser.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              variant="accent"
              size="lg"
              onClick={() => navigate('/register')}
              icon={ArrowRight}
              iconPosition="right"
            >
              Create Account
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/login')}
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              Sign In to Portal
            </Button>
          </div>
        </div>
      </section>

      {/* Demo Sign In Modal */}
      <Modal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        title="Launch EduBridge Demonstration"
        description="Select a role workspace to evaluate the frontend foundation."
        maxWidth="max-w-md"
      >
        <div className="space-y-2.5 text-xs">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-900">
            <strong>Frontend Prototype Notice:</strong> Real authentication and PostgreSQL persistence will be integrated in subsequent milestones.
          </div>

          <button
            onClick={() => handleLaunchRole('STUDENT')}
            className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 text-left transition-all flex items-center justify-between cursor-pointer"
          >
            <div>
              <div className="font-bold text-slate-900 text-xs">Student Portal</div>
              <div className="text-[11px] text-slate-500">B Rukshith Naidu (B.Tech ICT 4th Year)</div>
            </div>
            <span className="text-[10px] font-mono text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
              /app/student
            </span>
          </button>

          <button
            onClick={() => handleLaunchRole('TEACHER')}
            className="w-full p-3 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-left transition-all flex items-center justify-between cursor-pointer"
          >
            <div>
              <div className="font-bold text-slate-900 text-xs">Faculty & Mentor Portal</div>
              <div className="text-[11px] text-slate-500">Dr. Sarah Jenkins (Associate Professor)</div>
            </div>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
              /app/teacher
            </span>
          </button>

          <button
            onClick={() => handleLaunchRole('PARENT')}
            className="w-full p-3 rounded-xl border border-slate-200 hover:border-purple-500 hover:bg-purple-50/40 text-left transition-all flex items-center justify-between cursor-pointer"
          >
            <div>
              <div className="font-bold text-slate-900 text-xs">Parent & Guardian Portal</div>
              <div className="text-[11px] text-slate-500">David Chen (Spanish Speaking Parent)</div>
            </div>
            <span className="text-[10px] font-mono text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
              /app/parent
            </span>
          </button>

          <button
            onClick={() => handleLaunchRole('ADMIN')}
            className="w-full p-3 rounded-xl border border-slate-200 hover:border-amber-500 hover:bg-amber-50/40 text-left transition-all flex items-center justify-between cursor-pointer"
          >
            <div>
              <div className="font-bold text-slate-900 text-xs">University Admin / HOD</div>
              <div className="text-[11px] text-slate-500">Prof. Robert Vance (HOD Computer Science)</div>
            </div>
            <span className="text-[10px] font-mono text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
              /app/admin
            </span>
          </button>
        </div>
      </Modal>
    </div>
  );
}
