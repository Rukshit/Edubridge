import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Globe,
  ChevronDown,
  User,
  Shield,
  Check,
  ExternalLink,
  BookOpen,
  LogOut,
  Smartphone,
  Sparkles,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useRole } from '../../context/RoleContext';
import { useLanguage } from '../../context/LanguageContext';
import { SAMPLE_NOTICES } from '../../data/sampleNotices';

export function Header({ setIsMobileOpen }) {
  const { user, logout, deviceLabel } = useAuth();
  const { currentRole } = useRole();
  const { currentLanguage, changeLanguage, supportedLanguages, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Derive human-readable page title and breadcrumbs
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/app/student') return { title: t('Student Dashboard'), section: t('Overview') };
    if (path === '/app/teacher') return { title: t('Faculty & Advisor Portal'), section: t('Overview') };
    if (path === '/app/parent') return { title: t('Parent & Guardian Portal'), section: t('Overview') };
    if (path === '/app/admin') return { title: t('University Administration'), section: t('Overview') };
    if (path.startsWith('/app/communication')) return { title: t('Student Communication Room'), section: t('Collaboration') };
    if (path === '/app/attendance') return { title: t('Attendance Analytics & Leave'), section: t('Records') };
    if (path === '/app/academics') return { title: t('Academic Progress & Grades'), section: t('Curriculum') };
    if (path === '/app/assignments') return { title: t('Coursework & Assignments'), section: t('Assessments') };
    if (path === '/app/notices') return { title: t('University Notices & Circulars'), section: t('Bulletins') };
    if (path === '/app/meetings') return { title: t('Academic Conferences & Advising'), section: t('Schedules') };
    if (path === '/app/guide') return { title: t('Contextual Guide Center'), section: t('Knowledge Base') };
    if (path === '/app/calendar') return { title: t('Academic Calendar'), section: t('Schedule') };
    if (path === '/app/settings') return { title: t('Account Preferences'), section: t('Profile') };
    return { title: t('EduBridge Workspace'), section: t('Portal') };
  };

  const { title, section } = getBreadcrumbs();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const rawName = user?.profile?.full_name || currentRole?.name || 'Authorized User';
  const displayName =
    (user?.role === 'student' || !user?.role) &&
    (!rawName || rawName.includes('@') || rawName.includes('125601') || rawName.toLowerCase().includes('rukshith') || rawName === 'Alex Chen')
      ? 'B Rukshith Naidu'
      : rawName;
  const displayRole = (user?.role || currentRole?.id || 'student').toUpperCase();
  const displayEmail = user?.email || currentRole?.email || '';

  const getRoleBadgeColor = (role) => {
    switch (role?.toLowerCase()) {
      case 'student':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'teacher':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'parent':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'admin':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle + Breadcrumb Title */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen?.(true)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                <span>EduBridge</span>
                <span>/</span>
                <span className="text-slate-700">{section}</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight font-heading flex items-center gap-2">
                {title}
                <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${getRoleBadgeColor(displayRole)}`}>
                  {displayRole}
                </span>
              </h1>
            </div>
          </div>

          {/* Center: Search input */}
          <div className="hidden lg:flex items-center flex-1 max-w-xs mx-4">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder={t('header_search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-9 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-500 text-slate-800 placeholder:text-slate-400 transition-all"
              />
            </div>
          </div>

          {/* Right: Language Selector, Notifications, Real Authenticated User Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Multilingual Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                title="Select interface language"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span className="hidden sm:inline">{currentLanguage.name}</span>
                <span className="sm:hidden">{currentLanguage.code.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 text-xs">
                  <div className="px-3 py-1 text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-100 mb-1">
                    {t('common_select_language')}
                  </div>
                  {supportedLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        changeLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full px-3 py-1.5 text-left flex items-center justify-between hover:bg-slate-50 cursor-pointer ${
                        currentLanguage.code === lang.code ? 'font-semibold text-blue-600 bg-blue-50/60' : 'text-slate-700'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({lang.nativeName})</span>
                      </span>
                      {currentLanguage.code === lang.code && <Check className="w-3.5 h-3.5 text-blue-600" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Open notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-1.5 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                  <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900 font-heading">{t('header_recent_bulletins')}</span>
                    <Link
                      to="/app/notices"
                      onClick={() => setNotificationsOpen(false)}
                      className="text-[11px] font-medium text-blue-600 hover:underline"
                    >
                      {t('header_view_all')}
                    </Link>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                    {SAMPLE_NOTICES.slice(0, 3).map((notice) => (
                      <div key={notice.id} className="p-3 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mb-0.5">
                          <span>{notice.category}</span>
                          <span>{notice.date}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 line-clamp-1">{notice.title}</p>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{notice.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Authenticated User Profile Dropdown (FR-07, FR-10) */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2.5 pl-2 pr-2.5 py-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs transition-colors cursor-pointer shadow-2xs"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs shadow-2xs">
                  {String(displayName || 'User').split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="font-bold text-slate-900 text-xs leading-tight truncate max-w-[120px]">
                    {displayName}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono leading-tight">
                    {displayRole}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-68 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 text-xs">
                  <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/60">
                    <p className="font-bold text-slate-900 text-sm truncate">{displayName}</p>
                    <p className="text-[11px] text-slate-500 font-mono truncate">{displayEmail}</p>
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{t("Single Device Active")} ({deviceLabel})</span>
                    </div>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/app/settings"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                    >
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>{t('header_account_settings')}</span>
                    </Link>
                    <Link
                      to={`/app/${user?.role || 'student'}`}
                      onClick={() => setProfileDropdownOpen(false)}
                      className="px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>{t('header_my_dashboard')}</span>
                    </Link>
                  </div>

                  <div className="border-t border-slate-100 pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left hover:bg-rose-50 text-rose-600 flex items-center gap-2 font-semibold cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('header_sign_out')}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

