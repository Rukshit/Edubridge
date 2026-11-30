import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Users,
  Building2,
  GraduationCap,
  ShieldCheck,
  UserCheck,
  MessageSquareShare,
  Search,
  Plus,
  BookOpen,
  BellRing,
  CheckCircle2,
  AlertCircle,
  FileText,
  Settings,
  Check,
  X,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { StatCard } from '../../components/dashboard/StatCard';
import { QuickActions } from '../../components/dashboard/QuickActions';
import {
  SAMPLE_ADMIN_METRICS,
  SAMPLE_DEPARTMENTS,
} from '../../data/sampleUsers';
import { Modal } from '../../components/ui/Modal';
import { useLanguage } from '../../context/LanguageContext';
import { adminService, parentStudentService } from '../../lib/supabaseClient';
import { useAuth } from '../../context/AuthContext';

export function AdminDashboard() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const metrics = SAMPLE_ADMIN_METRICS;

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [addUserModalOpen, setAddUserModalOpen] = useState(false);

  // New user form state
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('student');

  // Pending Parent-Student Links
  const [pendingLinks, setPendingLinks] = useState([]);
  const [notice, setNotice] = useState('');

  const loadData = () => {
    setUsers(adminService.getAllUsers());
    setPendingLinks(parentStudentService.getAllPendingLinks());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApproveAccount = (userId) => {
    adminService.updateAccountStatus(userId, 'active');
    setNotice('User account approved and activated successfully.');
    loadData();
    setTimeout(() => setNotice(''), 3000);
  };

  const handleSuspendAccount = (userId) => {
    adminService.updateAccountStatus(userId, 'suspended');
    setNotice('User account has been suspended.');
    loadData();
    setTimeout(() => setNotice(''), 3000);
  };

  const handleApproveLink = (linkId) => {
    parentStudentService.approveLink(linkId, currentUser?.id || 'usr-admin-01');
    setNotice('Parent-Student link approved. The parent can now view student academic records.');
    loadData();
    setTimeout(() => setNotice(''), 3000);
  };

  const handleRejectLink = (linkId) => {
    parentStudentService.rejectLink(linkId, currentUser?.id || 'usr-admin-01');
    setNotice('Parent-Student link request rejected.');
    loadData();
    setTimeout(() => setNotice(''), 3000);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    const created = {
      id: `usr-${Date.now()}`,
      email: newUserEmail.trim(),
      password: 'password123',
      role: newUserRole,
      account_status: 'active',
      created_at: new Date().toISOString(),
      profile: {
        full_name: newUserName.trim(),
        department: 'Computer Science & Engineering',
        preferred_language: 'en',
      }
    };

    const updated = [created, ...users];
    localStorage.setItem('edubridge_users', JSON.stringify(updated));
    setUsers(updated);
    setNewUserName('');
    setNewUserEmail('');
    setAddUserModalOpen(false);
    setNotice(`User ${newUserName} successfully provisioned.`);
    setTimeout(() => setNotice(''), 3000);
  };

  const filteredUsers = users.filter((u) => {
    const name = u.profile?.full_name || u.name || '';
    const email = u.email || '';
    const dept = u.profile?.department || u.department || '';

    const matchSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      email.toLowerCase().includes(search.toLowerCase()) ||
      dept.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'ALL' || u.role.toLowerCase() === roleFilter.toLowerCase();
    return matchSearch && matchRole;
  });

  const pendingApprovalsCount = users.filter((u) => u.account_status === 'pending').length;

  const adminActions = [
    {
      label: 'Provision New User',
      description: 'Add student, teacher, or parent',
      icon: Plus,
      onClick: () => setAddUserModalOpen(true),
    },
    {
      label: 'Review Pending Approvals',
      description: `${pendingApprovalsCount} accounts waiting`,
      icon: Clock,
      onClick: () => setRoleFilter('ALL'),
    },
    {
      label: 'Broadcast Circular',
      description: 'Publish campus bulletin',
      icon: BellRing,
      onClick: () => navigate('/app/notices'),
    },
    {
      label: 'Contextual Guide Center',
      description: 'Manage handbook & FAQs',
      icon: BookOpen,
      onClick: () => navigate('/app/guide'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Title Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono font-medium text-amber-300 bg-amber-950/80 border border-amber-700/60 px-2.5 py-1 rounded-full uppercase tracking-wider">
            University Governance & Approvals (SRS FR-51)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 font-heading">
            Campus Administration Portal
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Overseeing School of Engineering & Computing • Autumn Semester 2026
          </p>
          <div className="text-xs text-amber-200 mt-2 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>
              Supabase PostgreSQL Database Connected • RLS Enforced
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 self-start md:self-center">
          <Button
            variant="accent"
            size="sm"
            onClick={() => setAddUserModalOpen(true)}
            icon={Plus}
          >
            Provision Account
          </Button>
        </div>
      </div>

      {notice && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Registered Users"
          value={users.length}
          subvalue="Database Accounts"
          icon={Users}
          badgeText="Verified RLS"
          trend={`${users.filter((u) => u.role === 'student').length} Students, ${users.filter((u) => u.role === 'teacher').length} Teachers`}
        />

        <StatCard
          title="Pending Approvals"
          value={pendingApprovalsCount}
          subvalue="Awaiting HOD Sign-off"
          icon={Clock}
          badgeText={pendingApprovalsCount > 0 ? 'Action Needed' : 'Up to Date'}
          trend="Teacher & Admin Requests"
        />

        <StatCard
          title="Parent Link Requests"
          value={pendingLinks.length}
          subvalue="Pending Verification"
          icon={UserCheck}
          badgeText="SRS FR-21"
          trend="Requires Student/Admin validation"
        />

        <StatCard
          title="Active Tri-Party Channels"
          value="1,148"
          subvalue="Campus Rooms"
          icon={MessageSquareShare}
          badgeText="Operational"
          trend="Single Active Device Policed"
        />
      </div>

      {/* Quick Actions */}
      <QuickActions actions={adminActions} title="Administrative Control Operations" />

      {/* Pending Parent-Student Links (FR-21, FR-25) */}
      {pendingLinks.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/20">
          <CardHeader className="bg-amber-50/60 border-b border-amber-200/80">
            <CardTitle className="text-sm font-semibold text-amber-900 flex items-center justify-between w-full">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                Pending Parent–Student Verification Requests ({pendingLinks.length})
              </span>
              <span className="text-[11px] font-mono text-amber-800">
                SRS FR-21: Explicit Authorization Required
              </span>
            </CardTitle>
          </CardHeader>
          <div className="divide-y divide-amber-100">
            {pendingLinks.map((link) => (
              <div key={link.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">
                    Student: {link.student_name} (Roll #{link.student_roll_no})
                  </span>
                  <span className="text-slate-600 text-[11px]">
                    Requested by Parent ID: {link.parent_user_id} ({link.relationship}) • {new Date(link.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleApproveLink(link.id)}
                    icon={Check}
                  >
                    Approve Link
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRejectLink(link.id)}
                    icon={X}
                  >
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* User Directory Management Table */}
      <Card>
        <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-600" />
              University User Directory & Role-Based Access Controls
            </CardTitle>
            <p className="text-xs text-slate-500 mt-0.5">
              Live identity records synchronized with Supabase public.users and public.profiles.
            </p>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search user, email, dept..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="text-xs py-1.5 px-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 cursor-pointer"
            >
              <option value="ALL">{t('All Roles')}</option>
              <option value="student">{t('Students')}</option>
              <option value="teacher">{t('Faculty')}</option>
              <option value="parent">{t('Parents')}</option>
              <option value="admin">{t('Administrators')}</option>
            </select>
          </div>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-mono text-[11px] uppercase border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">{t('User')}</th>
                <th className="py-3 px-4">{t('Role')}</th>
                <th className="py-3 px-4">{t('Department / Affiliation')}</th>
                <th className="py-3 px-4">{t('Account Status')}</th>
                <th className="py-3 px-4">Language</th>
                <th className="py-3 px-4 text-right">{t('Administrative Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((usr) => {
                const name = usr.profile?.full_name || usr.name || 'User';
                const dept = usr.profile?.department || usr.department || 'General';
                const lang = usr.profile?.preferred_language || 'en';
                const status = usr.account_status || usr.status || 'active';

                const statusBadge =
                  status === 'active'
                    ? 'success'
                    : status === 'pending'
                    ? 'warning'
                    : 'danger';

                const roleBadge =
                  usr.role === 'admin'
                    ? 'warning'
                    : usr.role === 'teacher'
                    ? 'success'
                    : usr.role === 'parent'
                    ? 'purple'
                    : 'info';

                return (
                  <tr key={usr.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div>
                        <span className="font-semibold text-slate-900 block">
                          {name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {usr.email}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <Badge variant={roleBadge} size="sm">
                        {usr.role?.toUpperCase()}
                      </Badge>
                    </td>

                    <td className="py-3 px-4 text-slate-600">
                      {dept}
                    </td>

                    <td className="py-3 px-4">
                      <Badge variant={statusBadge} size="sm" dot>
                        {status.toUpperCase()}
                      </Badge>
                    </td>

                    <td className="py-3 px-4 font-mono uppercase text-slate-500">
                      {lang}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {status === 'pending' && (
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleApproveAccount(usr.id)}
                            icon={Check}
                          >
                            Approve
                          </Button>
                        )}
                        {status === 'active' && usr.role !== 'admin' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleSuspendAccount(usr.id)}
                            className="text-rose-600 hover:bg-rose-50"
                          >
                            Suspend
                          </Button>
                        )}
                        {status === 'suspended' && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleApproveAccount(usr.id)}
                          >
                            Reactivate
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add User Modal */}
      <Modal
        isOpen={addUserModalOpen}
        onClose={() => setAddUserModalOpen(false)}
        title="Provision University Account"
        description="Creates an authorized user in the system database."
      >
        <form onSubmit={handleCreateUser} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Full Legal Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Dr. Arthur Doyle or Maya Lin"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              University Email Address
            </label>
            <input
              type="email"
              required
              placeholder="e.g. user@university.demo"
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Assigned Role
            </label>
            <select
              value={newUserRole}
              onChange={(e) => setNewUserRole(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg text-xs cursor-pointer"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher / Faculty Advisor</option>
              <option value="parent">Parent / Guardian</option>
              <option value="admin">Administrator / HOD</option>
            </select>
          </div>

          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-[11px] text-blue-800">
            Default password will be set to <code>password123</code>. The user will be required to verify their email OTP upon initial login.
          </div>

          <div className="pt-2 flex justify-end gap-2 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setAddUserModalOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="accent" size="sm" type="submit">
              Provision Account
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
