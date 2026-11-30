import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Calculator,
  Award,
  CheckCircle2,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/dashboard/StatCard';
import { SAMPLE_COURSES } from '../../data/sampleCourses';
import { CURRENT_STUDENT } from '../../data/sampleStudents';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export function AcademicsPage() {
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
  const courses = SAMPLE_COURSES;
  const [expandedCourseCode, setExpandedCourseCode] = useState('CS301');

  // GPA Simulator state
  const [simulatedGrades, setSimulatedGrades] = useState({
    CS301: 4.0, // A
    CS304: 3.7, // A-
    CS308: 3.3, // B+
    MATH302: 4.0, // A
  });

  const calculateSimulatedGPA = () => {
    let totalQualityPoints = 0;
    let totalCredits = 0;
    courses.forEach((c) => {
      const gpaValue = simulatedGrades[c.code] !== undefined ? simulatedGrades[c.code] : 3.7;
      totalQualityPoints += gpaValue * c.credits;
      totalCredits += c.credits;
    });
    return totalCredits > 0 ? (totalQualityPoints / totalCredits).toFixed(2) : '3.72';
  };

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Academic Curriculum & Gradebook
            </h2>
            <Badge variant="indigo" size="sm">
              Autumn 2026
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Official coursework, continuous internal assessment breakdown, and GPA projection.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="success" size="lg">
            Dean's Honor Standing
          </Badge>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Current CGPA"
          value={student.gpa}
          subvalue="Scale 4.00"
          icon={GraduationCap}
          badgeText="Cumulative"
          trend="Target: 3.80"
        />

        <StatCard
          title="Credits Completed"
          value={`${student.creditsCompleted} / ${student.totalCredits}`}
          subvalue="B.Tech Degree"
          icon={Award}
          badgeText="76.5% Done"
          trend="On track for 2027 graduation"
        />

        <StatCard
          title="Enrolled Courses"
          value={courses.length}
          subvalue="14 Credit Hours"
          icon={BookOpen}
          badgeText="Registered"
          trend="All prerequisites verified"
        />

        <StatCard
          title="Syllabus Progress"
          value="68.7%"
          subvalue="Average"
          icon={Clock}
          badgeText="Week 7 of 14"
          trend="Midterms completed"
        />
      </div>

      {/* Courses Accordion & Marks Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): Enrolled Courses with Module Progress */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 font-heading">
            Current Course Enrolments & Internal Assessment Marks
          </h3>

          {courses.map((course) => {
            const isExpanded = expandedCourseCode === course.code;

            return (
              <Card key={course.code} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedCourseCode(isExpanded ? null : course.code)
                  }
                  className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {course.code}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        {course.credits} Credits • {course.department}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">
                      {course.name}
                    </h4>

                    <div className="flex items-center gap-3 text-xs text-slate-500 pt-0.5">
                      <span>Instructor: <strong>{course.instructor}</strong></span>
                      <span>•</span>
                      <span>{course.schedule} ({course.room})</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-right shrink-0">
                    <div>
                      <span className="text-base font-extrabold font-mono text-emerald-600 block">
                        {course.internalMarks.percentage}%
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {course.internalMarks.totalEarned} / {course.internalMarks.totalMax} pts
                      </span>
                    </div>
                    <div className="text-slate-400">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/40 space-y-4 text-xs">
                    {/* Internal Marks breakdown grid */}
                    <div>
                      <h5 className="font-semibold text-slate-800 uppercase tracking-wider text-[10px] font-mono mb-2">
                        Continuous Internal Assessment (CIA) Components
                      </h5>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block font-mono">Quiz 1</span>
                          <span className="text-sm font-bold text-slate-800 font-mono">
                            {course.internalMarks.quiz1} / {course.internalMarks.quiz1Max}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block font-mono">Midterm Exam</span>
                          <span className="text-sm font-bold text-slate-800 font-mono">
                            {course.internalMarks.midterm} / {course.internalMarks.midtermMax}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block font-mono">Assignment 1</span>
                          <span className="text-sm font-bold text-slate-800 font-mono">
                            {course.internalMarks.assignment1} / {course.internalMarks.assignment1Max}
                          </span>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block font-mono">Project Milestone</span>
                          <span className="text-sm font-bold text-slate-800 font-mono">
                            {course.internalMarks.projectMilestone} / {course.internalMarks.projectMilestoneMax}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Syllabus modules */}
                    <div>
                      <h5 className="font-semibold text-slate-800 uppercase tracking-wider text-[10px] font-mono mb-2">
                        Syllabus Topic Modules
                      </h5>
                      <div className="space-y-1.5">
                        {course.modules.map((mod, i) => (
                          <div
                            key={i}
                            className="p-2 rounded-lg bg-white border border-slate-200 flex items-center justify-between text-xs"
                          >
                            <span className="text-slate-800 font-medium">
                              {mod.name}
                            </span>
                            <Badge
                              variant={
                                mod.status === 'Completed'
                                  ? 'success'
                                  : mod.status === 'In Progress'
                                  ? 'indigo'
                                  : 'default'
                              }
                              size="sm"
                            >
                              {mod.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Right Column (4 cols): GPA Simulator Calculator */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5 border-blue-200 bg-gradient-to-b from-blue-50/40 to-white">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-4 h-4 text-blue-600" />
              <h4 className="text-sm font-bold text-slate-900 font-heading">
                Interactive GPA Simulator
              </h4>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Simulate semester grade projections based on expected letter grades.
            </p>

            <div className="space-y-3 text-xs">
              {courses.map((course) => (
                <div key={course.code} className="flex items-center justify-between">
                  <span className="font-semibold text-slate-700 font-mono text-[11px]">
                    {course.code} ({course.credits} cr)
                  </span>
                  <select
                    value={simulatedGrades[course.code] || 3.7}
                    onChange={(e) =>
                      setSimulatedGrades({
                        ...simulatedGrades,
                        [course.code]: parseFloat(e.target.value),
                      })
                    }
                    className="p-1 rounded border border-slate-300 text-xs font-mono bg-white cursor-pointer"
                  >
                    <option value="4.0">A (4.00)</option>
                    <option value="3.7">A- (3.70)</option>
                    <option value="3.3">B+ (3.30)</option>
                    <option value="3.0">B (3.00)</option>
                    <option value="2.7">B- (2.70)</option>
                    <option value="2.0">C (2.00)</option>
                  </select>
                </div>
              ))}

              <div className="pt-4 border-t border-blue-200/80 text-center">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Projected Semester GPA
                </span>
                <span className="text-3xl font-black text-blue-700 font-heading">
                  {calculateSimulatedGPA()}
                </span>
                <span className="text-[11px] text-slate-500 block mt-1">
                  Cumulative Standing: Dean's Honor Roll
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
