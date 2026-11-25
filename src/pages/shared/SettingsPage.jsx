import React, { useState } from 'react';
import {
  Settings,
  User,
  Globe,
  Bell,
  Shield,
  Eye,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { useRole } from '../../context/RoleContext';
import { useLanguage } from '../../context/LanguageContext';

export function SettingsPage() {
  const { currentRole } = useRole();
  const { currentLanguage, changeLanguage, supportedLanguages, autoTranslateEnabled, setAutoTranslateEnabled } = useLanguage();

  const [savedNotification, setSavedNotification] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [roomNotifications, setRoomNotifications] = useState(true);
  const [showAttendanceToParent, setShowAttendanceToParent] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotification(true);
    setTimeout(() => setSavedNotification(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 font-heading">
              Platform & Account Settings
            </h2>
            <Badge variant="indigo" size="sm">
              Preferences
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage your personal profile, native language preferences, and communication privacy.
          </p>
        </div>

        {savedNotification && (
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Preferences saved locally!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              Active Profile Identity
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  defaultValue={currentRole.name}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-slate-50 text-slate-800"
                  readOnly
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Registered University Email
                </label>
                <input
                  type="email"
                  defaultValue={currentRole.email}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-slate-50 text-slate-800"
                  readOnly
                />
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-slate-600 flex items-center justify-between">
              <div>
                <span className="font-semibold block text-slate-800">
                  Active Demo Role: {currentRole.label}
                </span>
                <span className="text-[11px] text-slate-500">
                  Use the header dropdown to switch between student, teacher, parent, or admin personas.
                </span>
              </div>
              <Badge variant="indigo" size="sm">
                Demonstration
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Multilingual Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              Language & Automatic Translation Engine
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Preferred Interface & Communication Language
              </label>
              <select
                value={currentLanguage.code}
                onChange={(e) => changeLanguage(e.target.value)}
                className="w-full sm:w-72 p-2.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-800 cursor-pointer"
              >
                {supportedLanguages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">
                Messages from teachers or parents in other languages will automatically provide translation into this language.
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div>
                <span className="font-semibold text-slate-800 block">
                  Automatic Translation in Tri-Party Room
                </span>
                <span className="text-[11px] text-slate-500">
                  Instantly show translated text below incoming messages.
                </span>
              </div>
              <input
                type="checkbox"
                checked={autoTranslateEnabled}
                onChange={(e) => setAutoTranslateEnabled(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 cursor-pointer"
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications & Privacy */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-600" />
              Notification Channels & Academic Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <div>
                <span className="font-semibold text-slate-800 block">
                  Email Circulars & Notices
                </span>
                <span className="text-[11px] text-slate-500">
                  Receive official university circulars via email.
                </span>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <div>
                <span className="font-semibold text-slate-800 block">
                  Tri-Party Room Urgent Mentions
                </span>
                <span className="text-[11px] text-slate-500">
                  Get notified when the advisor or parent tags you in academic discussion.
                </span>
              </div>
              <input
                type="checkbox"
                checked={roomNotifications}
                onChange={(e) => setRoomNotifications(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <span className="font-semibold text-slate-800 block">
                  Share Real-time Attendance with Linked Parent
                </span>
                <span className="text-[11px] text-slate-500">
                  Mandatory under University Academic Regulation §4.2 for undergraduate students.
                </span>
              </div>
              <input
                type="checkbox"
                checked={showAttendanceToParent}
                onChange={(e) => setShowAttendanceToParent(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 cursor-pointer"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="accent" size="md" type="submit">
            Save Preference Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
