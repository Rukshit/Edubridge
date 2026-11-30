import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareShare,
  CalendarCheck2,
  GraduationCap,
  FileCheck2,
  BellRing,
  Video,
  BookOpenCheck,
  CalendarDays,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { useLanguage } from '../../context/LanguageContext';

export function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const [collapsed, setCollapsed] = useState(false);
  const { currentRole } = useRole();
  const { t } = useLanguage();
  const location = useLocation();

  const navItems = [
    {
      labelKey: 'nav_overview',
      path: currentRole?.path || '/app/student',
      icon: LayoutDashboard,
      exact: true,
    },
    {
      labelKey: 'nav_communication',
      path: '/app/communication/std-101',
      icon: MessageSquareShare,
      badge: 'Tri-Party',
      highlight: true,
    },
    {
      labelKey: 'nav_attendance',
      path: '/app/attendance',
      icon: CalendarCheck2,
    },
    {
      labelKey: 'nav_academics',
      path: '/app/academics',
      icon: GraduationCap,
    },
    {
      labelKey: 'nav_assignments',
      path: '/app/assignments',
      icon: FileCheck2,
    },
    {
      labelKey: 'nav_notices',
      path: '/app/notices',
      icon: BellRing,
    },
    {
      labelKey: 'nav_meetings',
      path: '/app/meetings',
      icon: Video,
    },
    {
      labelKey: 'nav_guide',
      path: '/app/guide',
      icon: BookOpenCheck,
    },
    {
      labelKey: 'nav_calendar',
      path: '/app/calendar',
      icon: CalendarDays,
    },
    {
      labelKey: 'nav_settings',
      path: '/app/settings',
      icon: Settings,
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 border-r border-slate-800">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/80">
        <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-xs">
            <GraduationCap className="w-4 h-4" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-white tracking-tight text-base font-heading">
                EduBridge
              </span>
              <span className="text-[9px] uppercase font-mono tracking-widest text-slate-400 font-semibold -mt-0.5">
                University Hub
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Role Indicator Banner */}
      {!collapsed ? (
        <div className="px-4 py-3 border-b border-slate-800/60 bg-slate-950/40">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold">
              Current Role View
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded font-mono bg-blue-900/60 text-blue-300 border border-blue-700/50">
              Demo
            </span>
          </div>
          <div className="font-semibold text-white text-xs truncate">{currentRole?.name || 'B Rukshith Naidu'}</div>
          <div className="text-[11px] text-slate-400 truncate">{currentRole?.subtitle || 'B.Tech ICT • 4th Year'}</div>
        </div>
      ) : (
        <div className="py-2 flex justify-center border-b border-slate-800/60">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" title={currentRole?.name || 'Student'} />
        </div>
      )}

      {/* Navigation List */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className={`text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-400 mb-2 px-3 ${collapsed ? 'text-center' : ''}`}>
          {collapsed ? '—' : t('nav_navigation')}
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const label = t(item.labelKey);

          return (
            <NavLink
              key={item.labelKey}
              to={item.path}
              end={Boolean(item.exact)}
              onClick={() => setIsMobileOpen?.(false)}
              className={({ isActive }) => {
                return `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group relative cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-xs'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                } ${item.highlight && !isActive ? 'text-blue-300 bg-blue-950/30 border border-blue-900/40' : ''}`;
              }}
              title={collapsed ? label : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!collapsed && (
                <div className="flex-1 flex items-center justify-between truncate">
                  <span className="truncate">{label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/30">
        {!collapsed ? (
          <div className="space-y-2">
            <Link
              to="/"
              className="flex items-center justify-between px-3 py-2 text-xs rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-3.5 h-3.5" /> {t('nav_landing')}
              </span>
              <span className="text-[10px] font-mono text-slate-400">Exit</span>
            </Link>
          </div>
        ) : (
          <Link
            to="/"
            className="flex justify-center p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
            title={t('nav_landing')}
          >
            <ExternalLink className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block shrink-0 transition-all duration-200 z-20 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className={`fixed top-0 bottom-0 ${collapsed ? 'w-16' : 'w-64'} transition-all duration-200`}>
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-900">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
