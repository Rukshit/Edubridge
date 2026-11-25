import React, { createContext, useContext, useMemo } from 'react';
import { useAuth } from './AuthContext';
import { CURRENT_STUDENT } from '../data/sampleStudents';
import { CURRENT_TEACHER } from '../data/sampleTeachers';
import { CURRENT_PARENT } from '../data/sampleParents';

const RoleContext = createContext();

export const ROLES = {
  STUDENT: {
    id: 'student',
    label: 'Student',
    path: '/app/student',
    user: CURRENT_STUDENT,
    name: CURRENT_STUDENT.name,
    email: CURRENT_STUDENT.email,
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    subtitle: 'B.Tech ICT • 4th Year',
  },
  TEACHER: {
    id: 'teacher',
    label: 'Teacher / Mentor',
    path: '/app/teacher',
    user: CURRENT_TEACHER,
    name: CURRENT_TEACHER.name,
    email: CURRENT_TEACHER.email,
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    subtitle: 'Associate Professor · ICT Dept',
  },
  PARENT: {
    id: 'parent',
    label: 'Parent',
    path: '/app/parent',
    user: CURRENT_PARENT,
    name: CURRENT_PARENT.name,
    email: CURRENT_PARENT.email,
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    subtitle: 'Parent of B Rukshith Naidu',
  },
  ADMIN: {
    id: 'admin',
    label: 'University Admin / HOD',
    path: '/app/admin',
    user: {
      name: 'Prof. Robert Vance',
      email: 'admin.hod@university.demo',
      department: 'HOD ICT & Computing',
    },
    name: 'Prof. Robert Vance',
    email: 'admin.hod@university.demo',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    subtitle: 'Dean of Faculty / HOD',
  },
};

export function RoleProvider({ children }) {
  const { user } = useAuth();

  // Determine active role dynamically from authenticated user
  const currentRole = useMemo(() => {
    if (!user) {
      return ROLES.STUDENT;
    }

    const roleKey = user.role?.toUpperCase();
    const base = ROLES[roleKey] || ROLES.STUDENT;

    const isStudent = user.role === 'student';
    let resolvedName = user.profile?.full_name;
    if (isStudent) {
      if (
        !resolvedName ||
        resolvedName.includes('@') ||
        resolvedName.includes('125601') ||
        resolvedName.toLowerCase().includes('rukshith') ||
        resolvedName === 'Alex Chen'
      ) {
        resolvedName = 'B Rukshith Naidu';
      }
    } else {
      resolvedName = resolvedName || user.email;
    }

    const resolvedSubtitle = isStudent
      ? 'B.Tech ICT • 4th Year'
      : user.profile?.department || base.subtitle;

    return {
      ...base,
      id: user.role || 'student',
      name: resolvedName || 'B Rukshith Naidu',
      email: user.email || '',
      subtitle: resolvedSubtitle || 'B.Tech ICT • 4th Year',
      user: {
        ...base.user,
        ...user,
        name: resolvedName || 'B Rukshith Naidu',
        email: user.email || '',
      }
    };
  }, [user]);

  const currentRoleKey = user?.role ? user.role.toUpperCase() : 'STUDENT';

  return (
    <RoleContext.Provider
      value={{
        currentRole,
        currentRoleKey,
        allRoles: ROLES,
        setRole: () => {}, // In real auth mode, role is bound to account
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
