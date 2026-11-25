import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
  Navigate,
} from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { RoleProvider } from './context/RoleContext';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { AppLayout } from './layouts/AppLayout';

// Public & Auth Pages
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Protected Route Guard
import { ProtectedRoute } from './components/navigation/ProtectedRoute';

// Role Dashboards
import { StudentDashboard } from './pages/student/StudentDashboard';
import { TeacherDashboard } from './pages/teacher/TeacherDashboard';
import { ParentDashboard } from './pages/parent/ParentDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Communication Room
import { CommunicationRoomPage } from './pages/communication/CommunicationRoomPage';

// Shared Academic & University Modules
import { AttendancePage } from './pages/shared/AttendancePage';
import { AcademicsPage } from './pages/shared/AcademicsPage';
import { AssignmentsPage } from './pages/shared/AssignmentsPage';
import { NoticesPage } from './pages/shared/NoticesPage';
import { MeetingsPage } from './pages/shared/MeetingsPage';
import { GuideCenterPage } from './pages/shared/GuideCenterPage';
import { CalendarPage } from './pages/shared/CalendarPage';
import { SettingsPage } from './pages/shared/SettingsPage';

function RoleIndexRedirect() {
  const { user } = useAuth();
  const role = user?.role || 'student';
  switch (role) {
    case 'teacher':
      return <Navigate to="/app/teacher" replace />;
    case 'parent':
      return <Navigate to="/app/parent" replace />;
    case 'admin':
      return <Navigate to="/app/admin" replace />;
    case 'student':
    default:
      return <Navigate to="/app/student" replace />;
  }
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      {/* Authentication Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Protected Application Shell */}
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        {/* Default redirect: dynamically redirected by role */}
        <Route index element={<RoleIndexRedirect />} />

        {/* Role-Protected Dashboards (FR-18 to FR-22) */}
        <Route
          path="student"
          element={
            <ProtectedRoute allowedRoles={['student', 'admin']}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="teacher"
          element={
            <ProtectedRoute allowedRoles={['teacher', 'admin']}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="parent"
          element={
            <ProtectedRoute allowedRoles={['parent', 'admin']}>
              <ParentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Student-Specific Communication Room (FR-27 to FR-33) */}
        <Route path="communication/:studentId" element={<CommunicationRoomPage />} />

        {/* Shared Academic & University Modules */}
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="academics" element={<AcademicsPage />} />
        <Route path="assignments" element={<AssignmentsPage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="meetings" element={<MeetingsPage />} />
        <Route path="guide" element={<GuideCenterPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      {/* Global Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </>
  )
);

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <RoleProvider>
          <RouterProvider router={router} />
        </RoleProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
