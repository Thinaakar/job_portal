'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Briefcase,
  ClipboardCheck,
  Bookmark,
  Calendar,
  FileText,
  User,
  Settings,
  Building,
  Users,
  BarChart3,
  Shield,
  Layers,
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  Download,
  Eye,
  Check,
  X,
  PlusCircle,
  ChevronDown,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  Bell,
  CheckCircle,
  HelpCircle,
  ExternalLink,
  Lock,
  ArrowRight,
  SlidersHorizontal,
  Mail,
  Phone,
  Info,
  MapPin,
  TrendingUp,
  Award,
  Compass
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

import { JobPortalLogo } from '@/components/ui/jobportal-logo';
import { cn } from '@/lib/utils';

interface DashboardClientProps {
  user: {
    id: string;
    displayName: string;
    email: string;
    role: 'candidate' | 'employer' | 'admin';
    skills?: string;
    companyName?: string;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// PRE-SEEDED MOCK DATA FOR ALL ROLES AND VIEWS
// ─────────────────────────────────────────────────────────────────────────────

const INITIAL_JOBS = [
  {
    id: 'job-1',
    title: 'Senior React Developer',
    companyName: 'TechCorp Solutions',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Full-time',
    salary: '$120,000 - $140,000',
    category: 'Software Engineering',
    skills: 'React, TypeScript, TailwindCSS',
    description: 'We are looking for a Senior React Developer to join our frontend team. You will lead the development of our flagship SaaS dashboard.',
    status: 'Active',
    applicantsCount: 14,
    employerId: 'employer-1',
    createdAt: '2026-06-25'
  },
  {
    id: 'job-2',
    title: 'Full Stack Engineer (Next.js & Node)',
    companyName: 'InnovateLabs',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100,000 - $130,000',
    category: 'Software Engineering',
    skills: 'Next.js, Node.js, PostgreSQL',
    description: 'Join our fast-growing startup to build next-generation collaboration tools. Work across the full stack with rich UI and animations.',
    status: 'Active',
    applicantsCount: 8,
    employerId: 'employer-1',
    createdAt: '2026-06-26'
  },
  {
    id: 'job-3',
    title: 'UI/UX Designer',
    companyName: 'DesignFlow Studio',
    location: 'New York, NY',
    type: 'Contract',
    salary: '$80 - $100 / hour',
    category: 'Design',
    skills: 'Figma, SaaS, Design System',
    description: 'Seeking a product designer to overhaul our candidate experience. Experience building complex dashboards is highly preferred.',
    status: 'Active',
    applicantsCount: 4,
    employerId: 'employer-1',
    createdAt: '2026-06-27'
  },
  {
    id: 'job-4',
    title: 'Mobile Engineer (Flutter)',
    companyName: 'AppFactory',
    location: 'Remote',
    type: 'Full-time',
    salary: '$90,000 - $110,000',
    category: 'Software Engineering',
    skills: 'Flutter, Dart, Mobile SDKs',
    description: 'Join our mobile team to create cross-platform applications. Maintain modular structures and implement native platform integrations.',
    status: 'Flagged',
    applicantsCount: 1,
    employerId: 'employer-2',
    createdAt: '2026-06-22'
  }
];

const INITIAL_APPLICATIONS = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Senior React Developer',
    companyName: 'TechCorp Solutions',
    candidateId: 'candidate-1',
    candidateName: 'John Doe',
    candidateEmail: 'candidate@jobportal.local',
    candidatePhone: '9876543210',
    skills: 'React, TypeScript, Next.js',
    status: 'Shortlisted',
    coverLetter: 'I am highly interested in the Senior React Developer role. I have been building apps using Next.js, TypeScript, and TailwindCSS for the last 3 years.',
    appliedDate: '2026-06-25'
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    jobTitle: 'Full Stack Engineer (Next.js & Node)',
    companyName: 'InnovateLabs',
    candidateId: 'candidate-2',
    candidateName: 'Alice Vance',
    candidateEmail: 'alice@innovatelabs.local',
    candidatePhone: '9988776655',
    skills: 'Next.js, Node.js, PostgreSQL',
    status: 'Applied',
    coverLetter: 'I would love to join InnovateLabs to build next-generation collaboration tools.',
    appliedDate: '2026-06-26'
  },
  {
    id: 'app-3',
    jobId: 'job-1',
    jobTitle: 'Senior React Developer',
    companyName: 'TechCorp Solutions',
    candidateId: 'candidate-3',
    candidateName: 'Robert Vance',
    candidateEmail: 'bob@vancefrigeration.local',
    candidatePhone: '9000100020',
    skills: 'React, Redux, CSS',
    status: 'Interviewing',
    coverLetter: 'Looking for a Senior React position at TechCorp.',
    appliedDate: '2026-06-26'
  }
];

const INITIAL_COMPANIES = [
  { id: 'comp-1', name: 'TechCorp Solutions', industry: 'SaaS & Enterprise software', size: '100-500 employees', website: 'https://techcorp.solutions', status: 'Verified', jobsCount: 2 },
  { id: 'comp-2', name: 'InnovateLabs', industry: 'AI & Data Platforms', size: '20-50 employees', website: 'https://innovatelabs.local', status: 'Verified', jobsCount: 1 },
  { id: 'comp-3', name: 'AppFactory', industry: 'Mobile Applications', size: '10-20 employees', website: 'https://appfactory.local', status: 'Pending Review', jobsCount: 1 },
];

const INITIAL_INTERVIEWS = [
  { id: 'int-1', appId: 'app-1', candidateName: 'John Doe', jobTitle: 'Senior React Developer', date: '2026-07-02', timeSlot: '10:00 AM - 11:00 AM', status: 'Confirmed', type: 'Technical Panel', videoLink: 'https://meet.google.com/abc-defg-hij' },
  { id: 'int-2', appId: 'app-3', candidateName: 'Robert Vance', jobTitle: 'Senior React Developer', date: '2026-07-03', timeSlot: '02:00 PM - 03:00 PM', status: 'Confirmed', type: 'HR Screening', videoLink: 'https://meet.google.com/xyz-uvwx-yz' },
];

const INITIAL_AUDIT_LOGS = [
  { id: 'log-1', admin: 'admin@jobportal.local', action: 'Approved Company TechCorp Solutions', timestamp: '2026-06-28 10:12:00' },
  { id: 'log-2', admin: 'admin@jobportal.local', action: 'Flagged Job Posting Mobile Engineer (Flutter)', timestamp: '2026-06-28 11:45:00' },
];

const INITIAL_MASTER_CATEGORIES = ['Software Engineering', 'Design', 'Product Management', 'Marketing & Sales', 'Customer Success'];
const INITIAL_MASTER_SKILLS = ['React', 'TypeScript', 'TailwindCSS', 'Node.js', 'Figma', 'Next.js', 'Flutter', 'PostgreSQL', 'Python'];

const ROLE_PERMISSIONS_MATRIX: Record<string, Record<string, boolean>> = {
  admin: {
    'dashboard.view': true,
    'companies.verify': true,
    'jobs.moderate': true,
    'masterdata.edit': true,
    'reports.view': true,
    'permissions.toggle': true
  },
  employer: {
    'dashboard.view': true,
    'companies.verify': false,
    'jobs.moderate': false,
    'masterdata.edit': false,
    'reports.view': true,
    'permissions.toggle': false
  },
  candidate: {
    'dashboard.view': true,
    'companies.verify': false,
    'jobs.moderate': false,
    'masterdata.edit': false,
    'reports.view': false,
    'permissions.toggle': false
  }
};

const JOBPORTAL_RESOURCES = [
  { id: 'jobs', name: 'Job Postings' },
  { id: 'applications', name: 'Job Applications' },
  { id: 'companies', name: 'Company Profiles' },
  { id: 'users', name: 'User Accounts' },
  { id: 'reports', name: 'Moderation Reports' },
  { id: 'masterdata', name: 'Master Data Settings' },
];

const INITIAL_JOBPORTAL_ROLES = [
  { id: 'admin', name: 'Admin', isSystem: true },
  { id: 'employer', name: 'Employer', isSystem: true },
  { id: 'candidate', name: 'Candidate', isSystem: true },
  { id: 'moderator', name: 'Moderator', isSystem: true },
  { id: 'guest', name: 'Guest', isSystem: true },
];

const INITIAL_JOBPORTAL_PERMISSIONS: Record<string, Record<string, { create: boolean; read: boolean; update: boolean; delete: boolean }>> = {
  admin: {
    jobs: { create: true, read: true, update: true, delete: true },
    applications: { create: true, read: true, update: true, delete: true },
    companies: { create: true, read: true, update: true, delete: true },
    users: { create: true, read: true, update: true, delete: true },
    reports: { create: true, read: true, update: true, delete: true },
    masterdata: { create: true, read: true, update: true, delete: true },
  },
  employer: {
    jobs: { create: true, read: true, update: true, delete: true },
    applications: { create: false, read: true, update: true, delete: false },
    companies: { create: true, read: true, update: true, delete: false },
    users: { create: false, read: true, update: false, delete: false },
    reports: { create: true, read: false, update: false, delete: false },
    masterdata: { create: false, read: true, update: false, delete: false },
  },
  candidate: {
    jobs: { create: false, read: true, update: false, delete: false },
    applications: { create: true, read: true, update: true, delete: true },
    companies: { create: false, read: true, update: false, delete: false },
    users: { create: false, read: true, update: true, delete: false },
    reports: { create: true, read: false, update: false, delete: false },
    masterdata: { create: false, read: true, update: false, delete: false },
  },
  moderator: {
    jobs: { create: false, read: true, update: true, delete: true },
    applications: { create: false, read: true, update: false, delete: false },
    companies: { create: false, read: true, update: true, delete: false },
    users: { create: false, read: true, update: false, delete: false },
    reports: { create: false, read: true, update: true, delete: true },
    masterdata: { create: false, read: true, update: false, delete: false },
  },
  guest: {
    jobs: { create: false, read: true, update: false, delete: false },
    applications: { create: false, read: false, update: false, delete: false },
    companies: { create: false, read: true, update: false, delete: false },
    users: { create: false, read: false, update: false, delete: false },
    reports: { create: false, read: false, update: false, delete: false },
    masterdata: { create: false, read: false, update: false, delete: false },
  },
};

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter();
  
  // Navigation states
  const [currentRole, setCurrentRole] = useState<'candidate' | 'employer' | 'admin'>(user.role);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [notifLoading, setNotifLoading] = useState(false);

  const fetchNotifications = async () => {
    setNotifLoading(true);
    try {
      const res = await fetch(`/api/notifications?userId=${encodeURIComponent(user.email || 'global')}`);
      const json = await res.json();
      if (json.notifications) setNotifications(json.notifications);
    } catch {
      // silently fail — keep existing list
    } finally {
      setNotifLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    await fetch('/api/notifications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    }).catch(() => {});
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Core Entity States
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [interviews, setInterviews] = useState(INITIAL_INTERVIEWS);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);

  const [employersList, setEmployersList] = useState([
    {
      id: 'emp-1',
      name: 'Sarah Jenkins',
      company: 'TechCorp Solutions',
      email: 'sarah@techcorp.solutions',
      designation: 'Director of Talent',
      joinedDate: '2026-06-01',
      status: 'Active'
    },
    {
      id: 'emp-2',
      name: 'Michael Chang',
      company: 'InnovateLabs',
      email: 'm.chang@innovatelabs.local',
      designation: 'Engineering Recruiter',
      joinedDate: '2026-06-15',
      status: 'Active'
    }
  ]);

  const [candidatesList, setCandidatesList] = useState([
    {
      id: 'cand-1',
      name: 'John Doe',
      email: 'candidate@jobportal.local',
      phone: '987-654-3210',
      skills: 'React, Next.js, TypeScript, TailwindCSS',
      status: 'Active'
    },
    {
      id: 'cand-2',
      name: 'Jane Smith',
      email: 'janesmith@gmail.com',
      phone: '901-234-5678',
      skills: 'Python, Django, AWS, PostgreSQL',
      status: 'Active'
    }
  ]);
  const [categories, setCategories] = useState(INITIAL_MASTER_CATEGORIES);
  const [skills, setSkills] = useState(INITIAL_MASTER_SKILLS);

  // App Level Interactions
  const [toast, setToast] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
  const [scheduleInterviewOpen, setScheduleInterviewOpen] = useState(false);
  const [scheduleInterviewLoading, setScheduleInterviewLoading] = useState(false);
  const [scheduleInterviewForm, setScheduleInterviewForm] = useState({
    candidateName: '',
    jobTitle: '',
    date: '',
    timeSlot: '',
    type: 'Technical Panel',
    videoLink: '',
  });
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Candidate Resume profile state
  const [resumeProfile, setResumeProfile] = useState({
    displayName: user.displayName || 'John Doe',
    email: user.email || 'candidate@jobportal.local',
    phone: '9876543210',
    bio: 'Enthusiastic Full Stack Engineer with 3+ years of experience specializing in building beautiful React and Next.js user interfaces.',
    skills: 'React, Next.js, TypeScript, TailwindCSS, Node.js',
    experiences: [
      { id: 1, title: 'Frontend Developer', company: 'WebTech', duration: '2023 - 2026', desc: 'Maintained core SaaS layouts and user interfaces.' }
    ],
    educations: [
      { id: 1, degree: 'B.S. Computer Science', school: 'State University', duration: '2019 - 2023' }
    ]
  });

  // Employer Company profile state
  const [employerProfile, setEmployerProfile] = useState({
    name: 'TechCorp Solutions',
    website: 'https://techcorp.solutions',
    size: '100-500 employees',
    industry: 'SaaS & Enterprise software',
    description: 'TechCorp is a leading builder of productivity software, operational dashboards, and database tools for enterprise customers.'
  });

  // Master Permissions
  const [permissionsMatrix, setPermissionsMatrix] = useState(ROLE_PERMISSIONS_MATRIX);

  // Job Portal Roles and Permissions
  const [jobPortalRoles, setJobPortalRoles] = useState(INITIAL_JOBPORTAL_ROLES);
  const [selectedRoleForPermissions, setSelectedRoleForPermissions] = useState('admin');
  const [jobPortalPermissions, setJobPortalPermissions] = useState(INITIAL_JOBPORTAL_PERMISSIONS);
  const [newRoleName, setNewRoleName] = useState('');

  const triggerToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch {
      router.push('/');
    }
  };

  // Switch role locally for development/inspection
  const handleRoleSwitch = (role: 'candidate' | 'employer' | 'admin') => {
    setCurrentRole(role);
    setActiveTab('dashboard');
    triggerToast(`Switched workspace view to: ${role.toUpperCase()}`);
  };

  // Recharts Mock Analytics Data
  const employerFlowData = [
    { name: 'Jan', applicants: 12, hires: 1 },
    { name: 'Feb', applicants: 20, hires: 2 },
    { name: 'Mar', applicants: 15, hires: 1 },
    { name: 'Apr', applicants: 32, hires: 4 },
    { name: 'May', applicants: 45, hires: 5 },
    { name: 'Jun', applicants: 56, hires: 8 },
  ];

  const adminGrowthData = [
    { name: 'Week 1', signups: 120, jobsPosted: 45 },
    { name: 'Week 2', signups: 240, jobsPosted: 80 },
    { name: 'Week 3', signups: 350, jobsPosted: 120 },
    { name: 'Week 4', signups: 500, jobsPosted: 160 },
  ];

  const categoriesDistribution = [
    { name: 'Software', value: 40, color: '#0ea5e9' },
    { name: 'Design', value: 25, color: '#6366f1' },
    { name: 'Product', value: 20, color: '#f59e0b' },
    { name: 'Marketing', value: 15, color: '#10b981' },
  ];

  // Dynamic calculations based on state
  const candidateStats = useMemo(() => {
    const appsCount = applications.filter(a => a.candidateId === 'candidate-1').length;
    const shortlistCount = applications.filter(a => a.candidateId === 'candidate-1' && a.status === 'Shortlisted').length;
    const interviewCount = interviews.length;
    return { appsCount, shortlistCount, interviewCount };
  }, [applications, interviews]);

  const employerStats = useMemo(() => {
    const activeJobs = jobs.filter(j => j.status === 'Active').length;
    const totalApplicants = applications.length;
    const hiredCount = applications.filter(a => a.status === 'Hired').length;
    return { activeJobs, totalApplicants, hiredCount };
  }, [jobs, applications]);

  const adminStats = useMemo(() => {
    const totalJobs = jobs.length;
    const totalComp = companies.length;
    const flagged = jobs.filter(j => j.status === 'Flagged').length;
    return { totalJobs, totalComp, flagged };
  }, [jobs, companies]);

  // Sidebar Menu mapping
  const sidebarMenus = {
    candidate: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'jobs', label: 'Jobs', icon: Briefcase },
      { id: 'applications', label: 'Applications', icon: ClipboardCheck },
      { id: 'saved', label: 'Saved Jobs', icon: Bookmark },
      { id: 'interviews', label: 'Interviews', icon: Calendar },
      { id: 'resume', label: 'Resume', icon: FileText },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
    employer: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'jobs', label: 'Jobs Management', icon: Briefcase },
      { id: 'applications', label: 'Pipeline Board', icon: ClipboardCheck },
      { id: 'candidates', label: 'Candidates DB', icon: Users },
      { id: 'interviews', label: 'Interviews', icon: Calendar },
      { id: 'company', label: 'Company Profile', icon: Building },
      { id: 'reports', label: 'Reports', icon: BarChart3 },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'companies', label: 'Companies', icon: Building },
      { id: 'employers', label: 'Employers', icon: Users },
      { id: 'candidates', label: 'Candidates', icon: User },
      { id: 'jobs', label: 'Jobs Moderation', icon: Briefcase },
      { id: 'reports', label: 'Reports', icon: BarChart3 },
      { id: 'roles', label: 'Roles & Permissions', icon: Shield },
      { id: 'master', label: 'Master Data', icon: Layers },
      { id: 'settings', label: 'Settings', icon: Settings },
    ]
  };

  const activeRoleMenus = sidebarMenus[currentRole] || [];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 font-body text-slate-900">
      
      {/* ─────────────────────────────────────────────────────────────────────────────
          PORTAL SIDEBAR
          ───────────────────────────────────────────────────────────────────────────── */}
      <aside
        className={cn(
          'hidden lg:flex flex-col border-r border-slate-200 bg-slate-950 h-full shrink-0 transition-all duration-300 relative z-30',
          collapsed ? 'w-20' : 'w-64'
        )}
      >
        {/* Sidebar Header */}
        <div className={cn('flex items-center justify-between px-4 py-4 border-b border-slate-800', collapsed && 'justify-center')}>
          {!collapsed && <JobPortalLogo size="sm" variant="light" />}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        </div>

        {/* User Identity Info */}
        <div className={cn('px-4 py-4 border-b border-slate-800 space-y-2 text-white', collapsed && 'text-center px-2')}>
          {!collapsed ? (
            <>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-sky-500 flex items-center justify-center font-bold text-white shadow-md">
                  {user.displayName.substring(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate">{user.displayName}</p>
                  <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-2.5 py-0.5 text-[9px] font-bold text-sky-400 uppercase tracking-wider">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                {currentRole} View
              </div>
            </>
          ) : (
            <div className="h-10 w-10 mx-auto rounded-xl bg-sky-500 flex items-center justify-center font-bold text-white shadow-md">
              {user.displayName.substring(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {activeRoleMenus.map((menu) => {
            const Icon = menu.icon;
            const isActive = activeTab === menu.id;
            return (
              <button
                key={menu.id}
                onClick={() => setActiveTab(menu.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl transition-all',
                  isActive
                    ? 'bg-sky-600/15 text-sky-400 border-l-4 border-sky-500'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-white',
                  collapsed && 'justify-center px-1'
                )}
                title={collapsed ? menu.label : undefined}
              >
                <Icon size={18} />
                {!collapsed && <span className="truncate">{menu.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Developer Switcher Gateways in Sidebar */}
        {!collapsed && (
          <div className="p-4 border-t border-slate-800 space-y-2">
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Developer Gates</p>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => handleRoleSwitch('candidate')}
                className={cn(
                  'py-1 text-[9px] font-bold rounded border text-center transition-all',
                  currentRole === 'candidate' ? 'border-sky-500 text-sky-400 bg-sky-950/20' : 'border-slate-800 text-slate-500 hover:text-slate-300'
                )}
              >
                Seeker
              </button>
              <button
                onClick={() => handleRoleSwitch('employer')}
                className={cn(
                  'py-1 text-[9px] font-bold rounded border text-center transition-all',
                  currentRole === 'employer' ? 'border-indigo-500 text-indigo-400 bg-indigo-950/20' : 'border-slate-800 text-slate-500 hover:text-slate-300'
                )}
              >
                Employer
              </button>
              <button
                onClick={() => handleRoleSwitch('admin')}
                className={cn(
                  'py-1 text-[9px] font-bold rounded border text-center transition-all',
                  currentRole === 'admin' ? 'border-slate-500 text-white bg-slate-800' : 'border-slate-800 text-slate-500 hover:text-slate-300'
                )}
              >
                Admin
              </button>
            </div>
          </div>
        )}

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all',
              collapsed && 'justify-center px-1'
            )}
          >
            <LogOut size={18} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* ─────────────────────────────────────────────────────────────────────────────
          MAIN APP PANEL
          ───────────────────────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        
        {/* Header toolbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 relative z-20 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-slate-600 hover:text-slate-900"
            >
              <Menu size={20} />
            </button>
            
            {/* Live Feed Status Ticker */}
            <div className="hidden sm:flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                Recruitment Node Online • Feed Synced
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Notifications panel */}
            <div className="relative">
              <button
                onClick={() => {
                  const next = !notificationsOpen;
                  setNotificationsOpen(next);
                  if (next) fetchNotifications();
                }}
                className="relative text-slate-600 hover:text-slate-900 p-2 rounded-xl hover:bg-slate-100 transition-all"
              >
                <Bell size={18} />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-sky-500 text-white text-[8px] font-black flex items-center justify-center">
                    {notifications.filter(n => !n.read).length > 9 ? '9+' : notifications.filter(n => !n.read).length}
                  </span>
                )}
              </button>
              
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 shadow-2xl rounded-2xl overflow-hidden z-50">
                  {/* Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-800">Notifications</span>
                      {notifications.filter(n => !n.read).length > 0 && (
                        <span className="bg-sky-500 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
                          {notifications.filter(n => !n.read).length} new
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      {notifications.some(n => !n.read) && (
                        <button onClick={markAllRead} className="text-[10px] font-bold text-sky-500 hover:text-sky-700">
                          Mark all read
                        </button>
                      )}
                      <button onClick={() => setNotificationsOpen(false)} className="text-slate-400 hover:text-slate-600 text-xs">✕</button>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                    {notifLoading ? (
                      <div className="p-6 text-center text-xs text-slate-400">
                        <div className="animate-spin inline-block h-4 w-4 border-2 border-sky-400 border-t-transparent rounded-full mb-2" />
                        <p>Loading notifications...</p>
                      </div>
                    ) : notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-400">
                        <Bell className="mx-auto mb-2 opacity-30" size={20} />
                        <p>No notifications yet</p>
                      </div>
                    ) : (
                      notifications.map(n => (
                        <button
                          key={n.id}
                          onClick={() => markAsRead(n.id)}
                          className={`w-full text-left px-4 py-3 space-y-0.5 transition-colors ${
                            n.read ? 'bg-white hover:bg-slate-50' : 'bg-sky-50/60 hover:bg-sky-50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-xs font-bold ${n.read ? 'text-slate-700' : 'text-sky-900'}`}>{n.title}</p>
                            {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-sky-500 mt-1 shrink-0" />}
                          </div>
                          <p className="text-[10px] text-slate-500 leading-relaxed">{n.message}</p>
                          {n.createdAt && (
                            <p className="text-[9px] text-slate-400 mt-0.5">
                              {new Date(n.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}
                            </p>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile trigger */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <p className="text-xs font-bold text-slate-900">{user.displayName}</p>
                <p className="text-[10px] text-slate-400 capitalize">{currentRole}</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-sky-500 flex items-center justify-center font-bold text-white shadow-sm border border-slate-100">
                {user.displayName.substring(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic content scroll container */}
        <main className="flex-1 overflow-y-auto no-scrollbar bg-slate-50/50 p-6 relative">
          
          {/* Toast Notification Alert */}
          {toast && (
            <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-slate-900 text-white border border-slate-800 p-4 shadow-2xl flex items-center gap-3 text-xs font-bold animate-bounce">
              <CheckCircle className="text-sky-400" size={16} />
              {toast.text}
            </div>
          )}

          {/* Breadcrumb path */}
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            <span>Home</span>
            <span>/</span>
            <span className="capitalize">{currentRole}</span>
            <span>/</span>
            <span className="text-sky-500 capitalize">{activeTab}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-950 tracking-tight capitalize">
                {activeTab.replace('_', ' ')} Workspace
              </h1>
              <p className="text-xs text-slate-500">Inspect operational lists, details, and configurations.</p>
            </div>
          </div>

          {/* ─────────────────────────────────────────────────────────────────────────────
              CANDIDATE VIEWS
              ───────────────────────────────────────────────────────────────────────────── */}
          {currentRole === 'candidate' && (
            <div className="space-y-6">
              
              {/* CANDIDATE: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* KPI Cards Grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center"><Briefcase size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Submitted Applications</p>
                      <h3 className="text-2xl font-bold text-slate-900">{candidateStats.appsCount}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><CheckCircle size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Shortlisted Profiles</p>
                      <h3 className="text-2xl font-bold text-slate-900">{candidateStats.shortlistCount}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Calendar size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Interviews Slated</p>
                      <h3 className="text-2xl font-bold text-slate-900">{candidateStats.interviewCount}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Award size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Profile Matches</p>
                      <h3 className="text-2xl font-bold text-slate-900">88%</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Active Funnel Kanban */}
                    <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 mb-4">Application Pipelines Tracker</h3>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Applied</p>
                          <div className="bg-white border border-slate-200 p-2.5 rounded-lg text-xs space-y-1">
                            <p className="font-bold">Full Stack Engineer</p>
                            <p className="text-[10px] text-indigo-600 font-semibold">InnovateLabs</p>
                          </div>
                        </div>
                        <div className="bg-sky-50/50 border border-sky-100 rounded-xl p-3.5 space-y-2">
                          <p className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">Shortlisted</p>
                          <div className="bg-white border border-sky-200 p-2.5 rounded-lg text-xs space-y-1">
                            <p className="font-bold">Senior React Developer</p>
                            <p className="text-[10px] text-sky-600 font-semibold">TechCorp Solutions</p>
                          </div>
                        </div>
                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 opacity-55">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Offered</p>
                          <p className="text-[10px] text-slate-400 text-center py-4 italic">Empty State</p>
                        </div>
                      </div>
                    </div>

                    {/* Interview Reminders Widget */}
                    <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 mb-3">Slated Meetings</h3>
                        {interviews.length === 0 ? (
                          <p className="text-xs text-slate-500 italic">No scheduled interviews slated.</p>
                        ) : (
                          <div className="space-y-3">
                            {interviews.map(int => (
                              <div key={int.id} className="border-l-4 border-indigo-500 pl-3 py-1 space-y-1">
                                <p className="text-xs font-bold text-slate-800">{int.jobTitle}</p>
                                <p className="text-[10px] text-slate-500">{int.type} • {int.date} ({int.timeSlot})</p>
                                <a href={int.videoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600 hover:underline">
                                  Join call <ExternalLink size={10} />
                                </a>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CANDIDATE: JOB SEARCH FEED */}
              {activeTab === 'jobs' && (
                <div className="space-y-4">
                  {/* search bar & filters */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search jobs by title or skill tag..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal className="text-slate-400 shrink-0" size={16} />
                      <select
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                        className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-700 bg-white focus:outline-none"
                      >
                        <option value="All">All types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Contract">Contract</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* jobs list */}
                    <div className="lg:col-span-7 space-y-3">
                      {jobs.filter(j => j.status === 'Active' && 
                        (j.title.toLowerCase().includes(searchQuery.toLowerCase()) || j.skills.toLowerCase().includes(searchQuery.toLowerCase())) &&
                        (statusFilter === 'All' || j.type === statusFilter)
                      ).map(job => (
                        <div
                          key={job.id}
                          onClick={() => setSelectedItem(job)}
                          className={cn(
                            'border bg-white rounded-2xl p-5 cursor-pointer transition-all hover:border-sky-300 hover:shadow-md relative',
                            selectedItem?.id === job.id ? 'border-sky-500 ring-2 ring-sky-500/10' : 'border-slate-200'
                          )}
                        >
                          <div className="flex justify-between items-start gap-4">
                            <div>
                              <h4 className="text-sm font-bold text-slate-900">{job.title}</h4>
                              <p className="text-[11px] font-semibold text-sky-600 mt-0.5">{job.companyName}</p>
                            </div>
                            <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                              {job.type}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-slate-500 line-clamp-2">{job.description}</p>
                          <div className="mt-4 flex items-center justify-between text-[10px] font-bold text-slate-400">
                            <span>{job.salary}</span>
                            <span className="flex items-center gap-1"><MapPin size={12} /> {job.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* jobs detail panel */}
                    <div className="lg:col-span-5">
                      {selectedItem ? (
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 sticky top-6">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-base font-bold text-slate-900">{selectedItem.title}</h3>
                              <p className="text-xs font-semibold text-sky-600">{selectedItem.companyName}</p>
                            </div>
                            <button onClick={() => setSelectedItem(null)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
                          </div>
                          
                          <div className="space-y-2 bg-slate-50 p-4 rounded-xl text-xs text-slate-600 border border-slate-100">
                            <div><span className="font-semibold text-slate-700">Location:</span> {selectedItem.location}</div>
                            <div><span className="font-semibold text-slate-700">Salary:</span> {selectedItem.salary}</div>
                            <div><span className="font-semibold text-slate-700">Required:</span> {selectedItem.skills}</div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Description</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">{selectedItem.description}</p>
                          </div>

                          {/* Action Button */}
                          <div className="pt-4 flex gap-2">
                            <button
                              onClick={() => {
                                // Add application mock
                                const isExists = applications.some(a => a.jobId === selectedItem.id && a.candidateId === 'candidate-1');
                                if (isExists) {
                                  triggerToast('You have already applied for this job!', 'error');
                                  return;
                                }
                                const newApp = {
                                  id: `app-${Date.now()}`,
                                  jobId: selectedItem.id,
                                  jobTitle: selectedItem.title,
                                  companyName: selectedItem.companyName,
                                  candidateId: 'candidate-1',
                                  candidateName: 'John Doe',
                                  candidateEmail: 'candidate@jobportal.local',
                                  candidatePhone: '9876543210',
                                  skills: resumeProfile.skills,
                                  status: 'Applied',
                                  coverLetter: 'Quick Application submitted through jobs portal feed.',
                                  appliedDate: new Date().toISOString().substring(0,10)
                                };
                                setApplications([newApp, ...applications]);
                                triggerToast(`Applied to ${selectedItem.title} successfully!`);
                              }}
                              className="flex-1 inline-flex items-center justify-center rounded-xl bg-sky-600 py-2.5 text-xs font-bold text-white hover:bg-sky-500 transition-colors"
                            >
                              Quick Apply
                            </button>
                            <button
                              onClick={() => {
                                triggerToast('Job saved to bookmark list!');
                              }}
                              className="px-3 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50"
                            >
                              <Bookmark size={16} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="border border-dashed border-slate-300 rounded-2xl p-12 text-center bg-slate-50/50">
                          <Compass className="mx-auto text-slate-400" size={32} />
                          <h4 className="text-xs font-bold text-slate-700 mt-3">Select a Job Listing</h4>
                          <p className="text-[10px] text-slate-400 mt-1">Select a card in the left list feed to examine company demands and apply.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* CANDIDATE: APPLICATIONS */}
              {activeTab === 'applications' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Submitted Job Requests</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Job Title</th>
                          <th className="p-4">Company</th>
                          <th className="p-4">Applied Date</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {applications.filter(a => a.candidateId === 'candidate-1').map(app => (
                          <tr key={app.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{app.jobTitle}</td>
                            <td className="p-4 text-sky-600 font-semibold">{app.companyName}</td>
                            <td className="p-4 text-slate-500">{app.appliedDate}</td>
                            <td className="p-4">
                              <span className={cn(
                                'rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                                app.status === 'Shortlisted' && 'bg-sky-100 text-sky-700',
                                app.status === 'Applied' && 'bg-slate-100 text-slate-600',
                                app.status === 'Interviewing' && 'bg-indigo-100 text-indigo-700'
                              )}>
                                {app.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => {
                                  setApplications(applications.filter(a => a.id !== app.id));
                                  triggerToast('Withdrew application request.', 'error');
                                }}
                                className="text-[10px] font-bold text-red-500 hover:text-red-700 transition-colors"
                              >
                                Withdraw
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* CANDIDATE: SAVED JOBS */}
              {activeTab === 'saved' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Senior React Developer</h4>
                        <p className="text-[10px] font-semibold text-sky-600">TechCorp Solutions</p>
                      </div>
                      <Bookmark className="text-sky-500 fill-sky-500" size={16} />
                    </div>
                    <p className="text-[11px] text-slate-500">San Francisco, CA (Hybrid) • $120k - $140k</p>
                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => triggerToast('Applied from saved list!')}
                        className="flex-1 rounded-xl bg-sky-600 py-1.5 text-[10px] font-bold text-white hover:bg-sky-500"
                      >
                        Apply Now
                      </button>
                      <button
                        onClick={() => triggerToast('Removed from saved list', 'error')}
                        className="px-2 border border-slate-200 rounded-xl text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* CANDIDATE: INTERVIEWS */}
              {activeTab === 'interviews' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Calendar Mock */}
                  <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-800 mb-4">Slated Dates Calendar</h3>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500 mb-2">
                      <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 border-t border-slate-100 pt-2">
                      {Array.from({ length: 28 }).map((_, idx) => {
                        const date = idx + 1;
                        const hasEvent = date === 2 || date === 3;
                        return (
                          <div key={idx} className={cn(
                            'aspect-square flex flex-col justify-between p-1.5 rounded-lg border border-slate-100',
                            hasEvent ? 'bg-indigo-50 border-indigo-200' : 'bg-slate-50'
                          )}>
                            <span className="text-[10px] font-bold text-slate-600">{date}</span>
                            {hasEvent && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 mx-auto" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interviews Panel */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Upcoming Panel Meetings</h3>
                      <div className="space-y-3">
                        {interviews.map(int => (
                          <div key={int.id} className="border-l-4 border-indigo-500 pl-3 py-1 space-y-1 text-xs">
                            <p className="font-bold text-slate-900">{int.jobTitle}</p>
                            <p className="text-[10px] text-slate-500">{int.type}</p>
                            <p className="text-[10px] font-bold text-indigo-600">{int.date} ({int.timeSlot})</p>
                            <div className="pt-2 flex gap-1.5">
                              <a href={int.videoLink} target="_blank" rel="noopener noreferrer" className="flex-1 bg-indigo-600 text-white rounded-lg py-1 text-center text-[10px] font-bold hover:bg-indigo-500">
                                Join Call
                              </a>
                              <button
                                onClick={() => {
                                  setSelectedItem(int);
                                  setActiveModal('reschedule');
                                }}
                                className="px-2 border border-slate-200 rounded-lg text-slate-600 text-[10px] font-bold hover:bg-slate-50"
                              >
                                Reschedule
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CANDIDATE: RESUME BUILDER */}
              {activeTab === 'resume' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <h3 className="text-sm font-bold text-slate-800">Resume & Experience Fields</h3>
                    <button
                      onClick={() => triggerToast('Resume changes saved!')}
                      className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500"
                    >
                      Save Changes
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        value={resumeProfile.displayName}
                        onChange={e => setResumeProfile({ ...resumeProfile, displayName: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phone</label>
                      <input
                        type="tel"
                        value={resumeProfile.phone}
                        onChange={e => setResumeProfile({ ...resumeProfile, phone: e.target.value.replace(/\D/g,'').slice(0,10) })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Professional Bio</label>
                    <textarea
                      rows={3}
                      value={resumeProfile.bio}
                      onChange={e => setResumeProfile({ ...resumeProfile, bio: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Skills Tags</label>
                    <input
                      type="text"
                      value={resumeProfile.skills}
                      onChange={e => setResumeProfile({ ...resumeProfile, skills: e.target.value })}
                      placeholder="React, Next.js, TypeScript"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>

                  {/* Drag and drop mock */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50/50 hover:bg-slate-50 cursor-pointer">
                    <FileText className="mx-auto text-slate-400" size={24} />
                    <p className="text-xs font-bold text-slate-700 mt-2">Upload Resume File</p>
                    <p className="text-[9px] text-slate-400 mt-0.5">Drag-and-drop your PDF here or click to browse. Max size 5MB.</p>
                  </div>
                </div>
              )}

              {/* CANDIDATE: SETTINGS */}
              {activeTab === 'settings' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-800">Notification Preferences</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                      Email alerts on matching job postings
                    </label>
                    <label className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                      SMS reminders on slated interview panels
                    </label>
                    <label className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <input type="checkbox" className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                      Make profile visible to vetted corporate recruiters
                    </label>
                  </div>
                  <button onClick={() => triggerToast('Preferences saved!')} className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500">
                    Save Config
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────────────────────
              EMPLOYER VIEWS
              ───────────────────────────────────────────────────────────────────────────── */}
          {currentRole === 'employer' && (
            <div className="space-y-6">
              
              {/* EMPLOYER: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* Stats KPIs */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center"><Briefcase size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Job Posts</p>
                      <h3 className="text-2xl font-bold text-slate-900">{employerStats.activeJobs}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Users size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Applications</p>
                      <h3 className="text-2xl font-bold text-slate-900">{employerStats.totalApplicants}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><CheckCircle size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hires Finalized</p>
                      <h3 className="text-2xl font-bold text-slate-900">{employerStats.hiredCount}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center"><Calendar size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Panel conversion</p>
                      <h3 className="text-2xl font-bold text-slate-900">42%</h3>
                    </div>
                  </div>

                  {/* Recharts Area Chart of Sourcing flow */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 mb-4">Applicants Traffic Sourcing</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={employerFlowData}>
                            <defs>
                              <linearGradient id="colorApplicants" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={11} />
                            <Tooltip />
                            <Area type="monotone" dataKey="applicants" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorApplicants)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 mb-3">Hiring Funnel Status</h3>
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>Screening</span>
                            <span>{applications.length} Candidates</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div className="bg-sky-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>Interview Slated</span>
                            <span>{interviews.length} Slated</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* EMPLOYER: JOBS MANAGEMENT */}
              {activeTab === 'jobs' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Job Postings</h3>
                    <button
                      onClick={() => setActiveModal('postjob')}
                      className="rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-500 flex items-center gap-1.5"
                    >
                      <PlusCircle size={14} /> Post New Job
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Job Title</th>
                          <th className="p-4">Location</th>
                          <th className="p-4">Required Skills</th>
                          <th className="p-4">Applicants</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {jobs.filter(j => j.employerId === 'employer-1').map(job => (
                          <tr key={job.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{job.title}</td>
                            <td className="p-4 text-slate-500">{job.location}</td>
                            <td className="p-4 text-slate-500">{job.skills}</td>
                            <td className="p-4 font-bold text-slate-600">{job.applicantsCount} applied</td>
                            <td className="p-4">
                              <span className={cn(
                                'rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                                job.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              )}>
                                {job.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => {
                                  setJobs(jobs.filter(j => j.id !== job.id));
                                  triggerToast('Removed job listing', 'error');
                                }}
                                className="text-[10px] font-bold text-red-500 hover:text-red-700"
                              >
                                Take Down
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* EMPLOYER: PIPELINE KANBAN */}
              {activeTab === 'applications' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Candidate Pipelines</h3>
                    <p className="text-[10px] text-slate-500">Update status by clicking transition controls on applicant cards.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Applied Column */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                      <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex justify-between">
                        <span>Applied</span>
                        <span className="bg-slate-200 px-2 rounded-full text-slate-700 text-[10px]">
                          {applications.filter(a => a.status === 'Applied').length}
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {applications.filter(a => a.status === 'Applied').map(app => (
                          <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 shadow-sm text-xs">
                            <p className="font-bold text-slate-900">{app.candidateName}</p>
                            <p className="text-[10px] text-slate-500">{app.jobTitle}</p>
                            <div className="pt-2 flex gap-1 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'Shortlisted' } : a));
                                  triggerToast(`${app.candidateName} shortlisted!`);
                                }}
                                className="w-full text-center text-[9px] font-bold py-1 bg-sky-50 text-sky-700 rounded hover:bg-sky-100"
                              >
                                Shortlist Candidate
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Shortlisted Column */}
                    <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-4 space-y-3">
                      <h4 className="text-xs font-bold text-sky-700 uppercase tracking-wider flex justify-between">
                        <span>Shortlisted</span>
                        <span className="bg-sky-100 px-2 rounded-full text-sky-800 text-[10px]">
                          {applications.filter(a => a.status === 'Shortlisted').length}
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {applications.filter(a => a.status === 'Shortlisted').map(app => (
                          <div key={app.id} className="bg-white border border-sky-200 rounded-xl p-3.5 space-y-2 shadow-sm text-xs">
                            <p className="font-bold text-slate-900">{app.candidateName}</p>
                            <p className="text-[10px] text-slate-500">{app.jobTitle}</p>
                            <div className="pt-2 flex gap-1 border-t border-slate-200">
                              <button
                                onClick={() => {
                                  setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'Interviewing' } : a));
                                  const newInt = {
                                    id: `int-${Date.now()}`,
                                    appId: app.id,
                                    candidateName: app.candidateName,
                                    jobTitle: app.jobTitle,
                                    date: new Date().toISOString().substring(0, 10),
                                    timeSlot: '03:00 PM - 04:00 PM',
                                    status: 'Confirmed',
                                    type: 'Technical interview',
                                    videoLink: 'https://meet.google.com/xyz'
                                  };
                                  setInterviews([...interviews, newInt]);
                                  triggerToast(`Scheduled meeting panel with ${app.candidateName}!`);
                                }}
                                className="w-full text-center text-[9px] font-bold py-1 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100"
                              >
                                Slated Interview
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interviewing Column */}
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                      <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider flex justify-between">
                        <span>Interviewing</span>
                        <span className="bg-slate-200 px-2 rounded-full text-slate-700 text-[10px]">
                          {applications.filter(a => a.status === 'Interviewing').length}
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {applications.filter(a => a.status === 'Interviewing').map(app => (
                          <div key={app.id} className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 shadow-sm text-xs">
                            <p className="font-bold text-slate-900">{app.candidateName}</p>
                            <p className="text-[10px] text-slate-500">{app.jobTitle}</p>
                            <div className="pt-2 flex gap-1 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'Hired' } : a));
                                  triggerToast(`${app.candidateName} hired!`);
                                }}
                                className="w-1/2 text-center text-[9px] font-bold py-1 bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100"
                              >
                                Offer job
                              </button>
                              <button
                                onClick={() => {
                                  setApplications(applications.map(a => a.id === app.id ? { ...a, status: 'Rejected' } : a));
                                  triggerToast(`Rejected application`, 'error');
                                }}
                                className="w-1/2 text-center text-[9px] font-bold py-1 bg-red-50 text-red-700 rounded hover:bg-red-100"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* EMPLOYER: CANDIDATES DATABASE */}
              {activeTab === 'candidates' && (
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search candidate directory by name or skills..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Candidate Profiles */}
                    {applications.filter(a => a.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) || a.skills.toLowerCase().includes(searchQuery.toLowerCase())).map(candidate => (
                      <div key={candidate.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-700">
                            {candidate.candidateName.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">{candidate.candidateName}</h4>
                            <p className="text-[10px] text-slate-400">{candidate.candidateEmail}</p>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Key Skills</p>
                          <p className="text-xs text-slate-600 font-semibold">{candidate.skills}</p>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-normal line-clamp-2 italic">"{candidate.coverLetter}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* EMPLOYER: INTERVIEWS */}
              {activeTab === 'interviews' && (
                <div className="space-y-4">
                  {/* Header with Schedule Button */}
                  <div className="flex items-center justify-between">
                    <div />
                    <button
                      onClick={() => setScheduleInterviewOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 text-xs font-extrabold shadow-md shadow-sky-600/20 transition-all"
                    >
                      <Plus size={14} /> Schedule Interview
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Scheduled Technical Panel Meetings</h3>
                      <span className="text-[10px] font-bold text-slate-400">{interviews.length} session{interviews.length !== 1 ? 's' : ''}</span>
                    </div>
                    {interviews.length === 0 ? (
                      <div className="p-10 text-center text-slate-400 text-xs">
                        No interviews scheduled yet. Click <strong>+ Schedule Interview</strong> to get started.
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                              <th className="p-4">Candidate</th>
                              <th className="p-4">Target Job</th>
                              <th className="p-4">Date / Time Slot</th>
                              <th className="p-4">Type</th>
                              <th className="p-4">Video Link</th>
                              <th className="p-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {interviews.map(int => (
                              <tr key={int.id} className="hover:bg-slate-50">
                                <td className="p-4 font-bold text-slate-900">{int.candidateName}</td>
                                <td className="p-4 text-slate-500">{int.jobTitle}</td>
                                <td className="p-4 font-semibold text-indigo-600">{int.date} ({int.timeSlot})</td>
                                <td className="p-4">
                                  <span className="bg-sky-50 text-sky-700 rounded-lg px-2 py-0.5 text-[10px] font-bold">{int.type}</span>
                                </td>
                                <td className="p-4">
                                  {int.videoLink ? (
                                    <a href={int.videoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sky-600 hover:underline font-bold text-[10px]">
                                      <ExternalLink size={11} /> Join Call
                                    </a>
                                  ) : (
                                    <span className="text-slate-300 text-[10px]">—</span>
                                  )}
                                </td>
                                <td className="p-4 text-right">
                                  <button
                                    onClick={() => {
                                      setInterviews(interviews.filter(i => i.id !== int.id));
                                      triggerToast('Cancelled meeting invite.', 'error');
                                    }}
                                    className="text-[10px] font-bold text-red-500 hover:text-red-700"
                                  >
                                    Cancel Meeting
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* SCHEDULE INTERVIEW MODAL */}
              {scheduleInterviewOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-slate-200 overflow-hidden">
                    {/* Modal Header */}
                    <div className="bg-gradient-to-r from-sky-600 to-indigo-600 px-6 py-5 flex items-center justify-between">
                      <div>
                        <h2 className="text-sm font-extrabold text-white">Schedule Interview</h2>
                        <p className="text-[10px] text-sky-100 mt-0.5">Fill in the details below to book a panel session</p>
                      </div>
                      <button onClick={() => setScheduleInterviewOpen(false)} className="text-white/70 hover:text-white transition-colors">
                        <X size={18} />
                      </button>
                    </div>

                    {/* Modal Form */}
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        setScheduleInterviewLoading(true);
                        try {
                          const res = await fetch('/api/interviews', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(scheduleInterviewForm),
                          });
                          const json = await res.json();
                          if (!res.ok) throw new Error(json.error || 'Failed to schedule');

                          // Add to local state immediately
                          const newInt = {
                            id: json.id || `int-${Date.now()}`,
                            appId: '',
                            candidateName: scheduleInterviewForm.candidateName,
                            jobTitle: scheduleInterviewForm.jobTitle,
                            date: scheduleInterviewForm.date,
                            timeSlot: scheduleInterviewForm.timeSlot,
                            status: 'Confirmed',
                            type: scheduleInterviewForm.type,
                            videoLink: scheduleInterviewForm.videoLink,
                          };
                          setInterviews([...interviews, newInt]);
                          setScheduleInterviewForm({ candidateName: '', jobTitle: '', date: '', timeSlot: '', type: 'Technical Panel', videoLink: '' });
                          setScheduleInterviewOpen(false);
                          triggerToast('Interview scheduled successfully!');
                        } catch (err: any) {
                          triggerToast(err.message || 'Failed to schedule interview', 'error');
                        } finally {
                          setScheduleInterviewLoading(false);
                        }
                      }}
                      className="p-6 space-y-4"
                    >
                      {/* Row 1 */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Candidate Name <span className="text-red-500">*</span></label>
                          <div className="relative">
                            <User className="absolute left-3 top-2.5 text-slate-400" size={13} />
                            <input
                              type="text"
                              required
                              placeholder="e.g. John Doe"
                              value={scheduleInterviewForm.candidateName}
                              onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, candidateName: e.target.value })}
                              className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-300"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Target Job Title <span className="text-red-500">*</span></label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-2.5 text-slate-400" size={13} />
                            <input
                              type="text"
                              required
                              placeholder="e.g. Senior React Developer"
                              value={scheduleInterviewForm.jobTitle}
                              onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, jobTitle: e.target.value })}
                              className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-300"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Interview Date <span className="text-red-500">*</span></label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-2.5 text-slate-400" size={13} />
                            <input
                              type="date"
                              required
                              value={scheduleInterviewForm.date}
                              onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, date: e.target.value })}
                              className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Time Slot <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. 10:00 AM - 11:00 AM"
                            value={scheduleInterviewForm.timeSlot}
                            onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, timeSlot: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-300"
                          />
                        </div>
                      </div>

                      {/* Row 3 */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Interview Type <span className="text-red-500">*</span></label>
                          <select
                            required
                            value={scheduleInterviewForm.type}
                            onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, type: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white"
                          >
                            <option value="Technical Panel">Technical Panel</option>
                            <option value="HR Screening">HR Screening</option>
                            <option value="Technical Interview">Technical Interview</option>
                            <option value="Culture Fit">Culture Fit</option>
                            <option value="Final Round">Final Round</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Video Call Link</label>
                          <div className="relative">
                            <ExternalLink className="absolute left-3 top-2.5 text-slate-400" size={13} />
                            <input
                              type="url"
                              placeholder="https://meet.google.com/..."
                              value={scheduleInterviewForm.videoLink}
                              onChange={e => setScheduleInterviewForm({ ...scheduleInterviewForm, videoLink: e.target.value })}
                              className="w-full rounded-xl border border-slate-200 pl-8 pr-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-300"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex gap-3 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setScheduleInterviewOpen(false)}
                          className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={scheduleInterviewLoading}
                          className="flex-1 rounded-xl bg-sky-600 hover:bg-sky-500 text-white py-2.5 text-xs font-extrabold shadow-sm transition-colors disabled:opacity-60"
                        >
                          {scheduleInterviewLoading ? 'Scheduling...' : 'Confirm Interview'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* EMPLOYER: COMPANY PROFILE */}
              {activeTab === 'company' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <h3 className="text-sm font-bold text-slate-800">Configure Company profile branding</h3>
                    <button onClick={() => triggerToast('Branding updated!')} className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500">
                      Save Branding
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Company Legal Name</label>
                      <input
                        type="text"
                        value={employerProfile.name}
                        onChange={e => setEmployerProfile({ ...employerProfile, name: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Website URL</label>
                      <input
                        type="url"
                        value={employerProfile.website}
                        onChange={e => setEmployerProfile({ ...employerProfile, website: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Company Size</label>
                      <input
                        type="text"
                        value={employerProfile.size}
                        onChange={e => setEmployerProfile({ ...employerProfile, size: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Industry</label>
                      <input
                        type="text"
                        value={employerProfile.industry}
                        onChange={e => setEmployerProfile({ ...employerProfile, industry: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Corporate Bio Description</label>
                    <textarea
                      rows={3}
                      value={employerProfile.description}
                      onChange={e => setEmployerProfile({ ...employerProfile, description: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 p-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* EMPLOYER: REPORTS */}
              {activeTab === 'reports' && (
                <div className="space-y-6">
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-sm font-bold text-slate-800">Job Category Listings Distribution</h3>
                      <button
                        onClick={() => triggerToast('Exported Report PDF simulation triggered!')}
                        className="rounded-xl border border-slate-200 hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 flex items-center gap-1.5"
                      >
                        <Download size={14} /> Export CSV
                      </button>
                    </div>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={categoriesDistribution}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                          <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                          <YAxis stroke="#94a3b8" fontSize={11} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* EMPLOYER: SETTINGS */}
              {activeTab === 'settings' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-800">Recruiter Team Members</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <p className="font-bold">Talent Acquisition Lead</p>
                        <p className="text-[10px] text-slate-400">recruiter@techcorp.local</p>
                      </div>
                      <span className="rounded bg-sky-100 text-sky-800 px-2 py-0.5 text-[9px] font-bold">Owner</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─────────────────────────────────────────────────────────────────────────────
              ADMIN VIEWS
              ───────────────────────────────────────────────────────────────────────────── */}
          {currentRole === 'admin' && (
            <div className="space-y-6">
              
              {/* ADMIN: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  {/* KPI stats */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center"><Building size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vetted Companies</p>
                      <h3 className="text-2xl font-bold text-slate-900">{adminStats.totalComp}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Briefcase size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Listings</p>
                      <h3 className="text-2xl font-bold text-slate-900">{adminStats.totalJobs}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center"><Shield size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Flagged Postings</p>
                      <h3 className="text-2xl font-bold text-slate-900">{adminStats.flagged}</h3>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
                      <div className="h-8 w-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><Users size={16} /></div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Platform Signups</p>
                      <h3 className="text-2xl font-bold text-slate-900">1,240</h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Growth Line chart */}
                    <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                      <h3 className="text-sm font-bold text-slate-800 mb-4">Weekly Platform Signups</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={adminGrowthData}>
                            <defs>
                              <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                            <YAxis stroke="#94a3b8" fontSize={11} />
                            <Tooltip />
                            <Area type="monotone" dataKey="signups" stroke="#6366f1" fillOpacity={1} fill="url(#colorSignups)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Audit Logs */}
                    <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                      <h3 className="text-sm font-bold text-slate-800">Admin Operations Logs</h3>
                      <div className="space-y-3">
                        {auditLogs.map(log => (
                          <div key={log.id} className="text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                            <p className="font-semibold text-slate-700">{log.action}</p>
                            <p className="text-[9px] text-slate-400 font-mono">{log.timestamp}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN: COMPANIES VERIFICATION */}
              {activeTab === 'companies' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Company Vetting Directory</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Company Name</th>
                          <th className="p-4">Industry Field</th>
                          <th className="p-4">Website</th>
                          <th className="p-4">Vetting Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {companies.map(comp => (
                          <tr key={comp.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{comp.name}</td>
                            <td className="p-4 text-slate-500">{comp.industry}</td>
                            <td className="p-4 text-slate-500 font-mono text-[11px]">{comp.website}</td>
                            <td className="p-4">
                              <span className={cn(
                                'rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                                comp.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              )}>
                                {comp.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedItem({ ...comp, __type: 'company' });
                                  setActiveModal('viewdetails');
                                }}
                                className="text-slate-400 hover:text-sky-600 transition-colors inline-flex items-center align-middle"
                                title="View Details"
                              >
                                <Eye size={16} />
                              </button>
                              {comp.status === 'Pending Review' && (
                                <button
                                  onClick={() => {
                                    setCompanies(companies.map(c => c.id === comp.id ? { ...c, status: 'Verified' } : c));
                                    setAuditLogs([{ id: `log-${Date.now()}`, admin: 'admin@jobportal.local', action: `Verified Company ${comp.name}`, timestamp: new Date().toISOString().replace('T',' ').substring(0,19) }, ...auditLogs]);
                                    triggerToast(`Approved company profile ${comp.name}!`);
                                  }}
                                  className="text-[10px] font-bold text-sky-600 hover:text-sky-800 align-middle"
                                >
                                  Verify Profile
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  setCompanies(companies.filter(c => c.id !== comp.id));
                                  triggerToast('Revoked company profile', 'error');
                                }}
                                className="text-[10px] font-bold text-red-500 hover:text-red-700 align-middle"
                              >
                                Revoke
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN: EMPLOYERS ROSTER */}
              {activeTab === 'employers' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Employers Roster</h3>
                    <span className="rounded bg-sky-100 text-sky-800 px-2 py-0.5 text-[10px] font-bold">{employersList.length} Vetted Recruiters</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Name</th>
                          <th className="p-4">Company</th>
                          <th className="p-4">Email</th>
                          <th className="p-4">Designation</th>
                          <th className="p-4">Joined Date</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {employersList.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="p-8 text-center text-slate-400 font-medium">No vetted recruiters found.</td>
                          </tr>
                        ) : (
                          employersList.map(emp => (
                            <tr key={emp.id} className="hover:bg-slate-50">
                              <td className="p-4 font-bold text-slate-900">{emp.name}</td>
                              <td className="p-4 text-sky-600 font-semibold">{emp.company}</td>
                              <td className="p-4 text-slate-500">{emp.email}</td>
                              <td className="p-4 text-slate-500">{emp.designation}</td>
                              <td className="p-4 text-slate-400">{emp.joinedDate}</td>
                              <td className="p-4">
                                <span className="bg-emerald-100 text-emerald-800 rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                                  {emp.status}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedItem({
                                      name: emp.name,
                                      company: emp.company,
                                      email: emp.email,
                                      designation: emp.designation,
                                      joinedDate: emp.joinedDate,
                                      status: emp.status,
                                      __type: 'employer'
                                    });
                                    setActiveModal('viewdetails');
                                  }}
                                  className="text-slate-400 hover:text-sky-600 transition-colors inline-flex items-center align-middle"
                                  title="View Details"
                                >
                                  <Eye size={16} />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Are you sure you want to delete recruiter ${emp.name}?`)) {
                                      setEmployersList(prev => prev.filter(item => item.id !== emp.id));
                                      triggerToast(`Successfully deleted recruiter ${emp.name}`, 'success');
                                    }
                                  }}
                                  className="text-slate-400 hover:text-red-600 transition-colors inline-flex items-center align-middle"
                                  title="Delete Recruiter"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN: CANDIDATES DATABASE */}
              {activeTab === 'candidates' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Candidates Directory</h3>
                    <span className="rounded bg-sky-100 text-sky-800 px-2 py-0.5 text-[10px] font-bold">{candidatesList.length} Candidates</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Name</th>
                          <th className="p-4">Email</th>
                          <th className="p-4">Phone Number</th>
                          <th className="p-4">Skills Profile</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {candidatesList.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-400 font-medium">No candidates registered.</td>
                          </tr>
                        ) : (
                          candidatesList.map(cand => (
                            <tr key={cand.id} className="hover:bg-slate-50">
                              <td className="p-4 font-bold text-slate-900">{cand.name}</td>
                              <td className="p-4 text-sky-600 font-semibold">{cand.email}</td>
                              <td className="p-4 text-slate-500">{cand.phone}</td>
                              <td className="p-4 text-slate-500">{cand.skills}</td>
                              <td className="p-4">
                                <span className="bg-emerald-100 text-emerald-800 rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                                  {cand.status}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedItem({
                                      name: cand.name,
                                      email: cand.email,
                                      phone: cand.phone,
                                      skills: cand.skills,
                                      status: cand.status,
                                      __type: 'candidate'
                                    });
                                    setActiveModal('viewdetails');
                                  }}
                                  className="text-slate-400 hover:text-sky-600 transition-colors inline-flex items-center align-middle"
                                  title="View Details"
                                >
                                  <Eye size={16} />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Are you sure you want to delete candidate ${cand.name}?`)) {
                                      setCandidatesList(prev => prev.filter(item => item.id !== cand.id));
                                      triggerToast(`Successfully deleted candidate ${cand.name}`, 'success');
                                    }
                                  }}
                                  className="text-slate-400 hover:text-red-600 transition-colors inline-flex items-center align-middle"
                                  title="Delete Candidate"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN: JOBS MODERATION BOARD */}
              {activeTab === 'jobs' && (
                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-slate-100">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Jobs Moderation board</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                          <th className="p-4">Job Title</th>
                          <th className="p-4">Company</th>
                          <th className="p-4">Flag status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {jobs.map(job => (
                          <tr key={job.id} className="hover:bg-slate-50">
                            <td className="p-4 font-bold text-slate-900">{job.title}</td>
                            <td className="p-4 text-slate-500">{job.companyName}</td>
                            <td className="p-4">
                              <span className={cn(
                                'rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider',
                                job.status === 'Flagged' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-500'
                              )}>
                                {job.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <button
                                onClick={() => {
                                  setSelectedItem({ ...job, __type: 'job' });
                                  setActiveModal('viewdetails');
                                }}
                                className="text-slate-400 hover:text-sky-600 transition-colors inline-flex items-center align-middle"
                                title="View Details"
                              >
                                <Eye size={16} />
                              </button>
                              {job.status === 'Flagged' && (
                                <button
                                  onClick={() => {
                                    setJobs(jobs.map(j => j.id === job.id ? { ...j, status: 'Active' } : j));
                                    triggerToast('Cleared flag reports!');
                                  }}
                                  className="text-[10px] font-bold text-emerald-600 hover:text-emerald-800 align-middle"
                                >
                                  Clear Report
                                </button>
                              )}
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete job posting "${job.title}"?`)) {
                                    setJobs(jobs.filter(j => j.id !== job.id));
                                    triggerToast('Removed job posting', 'error');
                                  }
                                }}
                                className="text-slate-400 hover:text-red-600 transition-colors inline-flex items-center align-middle"
                                title="Delete Posting"
                              >
                                <Trash2 size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN: REPORTS */}
              {activeTab === 'reports' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-800 mb-4">User Signups Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoriesDistribution}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                        >
                          {categoriesDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* ADMIN: ROLES & PERMISSIONS MATRIX */}
              {activeTab === 'roles' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Roles list & Add Role Form */}
                  <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="pb-3 border-b border-slate-100 mb-4">
                        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Job Portal Roles</h3>
                        <p className="text-[10px] text-slate-400 font-semibold mt-1">Select a role to customize its permissions matrix</p>
                      </div>

                      <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                        {jobPortalRoles.map(role => {
                          const isActive = selectedRoleForPermissions === role.id;
                          return (
                            <div
                              key={role.id}
                              onClick={() => setSelectedRoleForPermissions(role.id)}
                              className={cn(
                                'flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group',
                                isActive 
                                  ? 'bg-sky-50 border-sky-200 text-sky-700 shadow-sm' 
                                  : 'border-slate-100 hover:bg-slate-50 text-slate-700 hover:border-slate-200'
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  'h-2 w-2 rounded-full',
                                  isActive ? 'bg-sky-500' : 'bg-slate-300'
                                )} />
                                <span className="font-bold text-xs">{role.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  'text-[8px] font-bold uppercase px-1.5 py-0.5 rounded',
                                  role.isSystem 
                                    ? 'bg-slate-100 text-slate-400' 
                                    : 'bg-amber-100 text-amber-800'
                                )}>
                                  {role.isSystem ? 'System' : 'Custom'}
                                </span>
                                {!role.isSystem && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // Remove role
                                      setJobPortalRoles(jobPortalRoles.filter(r => r.id !== role.id));
                                      const updatedPerms = { ...jobPortalPermissions };
                                      delete updatedPerms[role.id];
                                      setJobPortalPermissions(updatedPerms);
                                      if (selectedRoleForPermissions === role.id) {
                                        setSelectedRoleForPermissions('admin');
                                      }
                                      triggerToast(`Deleted custom role: ${role.name}`, 'error');
                                    }}
                                    className="text-red-400 hover:text-red-600 transition-colors"
                                    title="Delete custom role"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Add Custom Role</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="e.g. Moderator, Guest"
                            value={newRoleName}
                            onChange={e => setNewRoleName(e.target.value)}
                            className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                          />
                          <button
                            onClick={() => {
                              const trimmed = newRoleName.trim();
                              if (!trimmed) {
                                triggerToast('Please enter a role name', 'error');
                                return;
                              }
                              if (jobPortalRoles.some(r => r.name.toLowerCase() === trimmed.toLowerCase())) {
                                triggerToast('Role already exists', 'error');
                                return;
                              }
                              const roleId = trimmed.toLowerCase().replace(/\s+/g, '-');
                              const newRole = { id: roleId, name: trimmed, isSystem: false };
                              
                              // Initialize with standard guest permissions as baseline
                              const baselinePerms = { ...INITIAL_JOBPORTAL_PERMISSIONS.guest };
                              
                              setJobPortalRoles([...jobPortalRoles, newRole]);
                              setJobPortalPermissions({
                                ...jobPortalPermissions,
                                [roleId]: JSON.parse(JSON.stringify(baselinePerms))
                              });
                              setSelectedRoleForPermissions(roleId);
                              setNewRoleName('');
                              triggerToast(`Created new role: ${trimmed}!`);
                            }}
                            className="bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-3 py-2 text-xs font-bold transition-colors inline-flex items-center gap-1"
                          >
                            <Plus size={14} /> Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Permissions Matrix for selected role */}
                  <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                      <div>
                        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Permissions Matrix: <span className="text-sky-500 normal-case">{jobPortalRoles.find(r => r.id === selectedRoleForPermissions)?.name}</span>
                        </h3>
                        <p className="text-[10px] text-slate-400 font-semibold mt-1">Configure CRUD permissions for Job Portal modules</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const updated = { ...jobPortalPermissions };
                            JOBPORTAL_RESOURCES.forEach(res => {
                              updated[selectedRoleForPermissions][res.id] = { create: true, read: true, update: true, delete: true };
                            });
                            setJobPortalPermissions(updated);
                            triggerToast('Granted all permissions');
                          }}
                          className="bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg px-2 py-1 text-[10px] font-bold border border-slate-200 transition-colors"
                        >
                          Grant All
                        </button>
                        <button
                          onClick={() => {
                            const updated = { ...jobPortalPermissions };
                            JOBPORTAL_RESOURCES.forEach(res => {
                              updated[selectedRoleForPermissions][res.id] = { create: false, read: false, update: false, delete: false };
                            });
                            setJobPortalPermissions(updated);
                            triggerToast('Revoked all permissions', 'error');
                          }}
                          className="bg-slate-50 hover:bg-slate-100 text-red-500 rounded-lg px-2 py-1 text-[10px] font-bold border border-slate-200 transition-colors"
                        >
                          Revoke All
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                            <th className="p-3">Job Portal Resource / Module</th>
                            <th className="p-3 text-center">Create</th>
                            <th className="p-3 text-center">Read (View)</th>
                            <th className="p-3 text-center">Update</th>
                            <th className="p-3 text-center">Delete</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {JOBPORTAL_RESOURCES.map(resource => {
                            const perms = jobPortalPermissions[selectedRoleForPermissions]?.[resource.id] || { create: false, read: false, update: false, delete: false };
                            return (
                              <tr key={resource.id} className="hover:bg-slate-50">
                                <td className="p-3 font-semibold text-slate-700">{resource.name}</td>
                                
                                {/* CREATE */}
                                <td className="p-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={perms.create}
                                    onChange={() => {
                                      const updated = { ...jobPortalPermissions };
                                      updated[selectedRoleForPermissions][resource.id].create = !perms.create;
                                      setJobPortalPermissions(updated);
                                      triggerToast(`Updated CREATE permission for ${resource.name}`);
                                    }}
                                    className="rounded text-sky-600 focus:ring-sky-500 h-4 w-4"
                                  />
                                </td>

                                {/* READ */}
                                <td className="p-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={perms.read}
                                    onChange={() => {
                                      const updated = { ...jobPortalPermissions };
                                      updated[selectedRoleForPermissions][resource.id].read = !perms.read;
                                      setJobPortalPermissions(updated);
                                      triggerToast(`Updated READ permission for ${resource.name}`);
                                    }}
                                    className="rounded text-sky-600 focus:ring-sky-500 h-4 w-4"
                                  />
                                </td>

                                {/* UPDATE */}
                                <td className="p-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={perms.update}
                                    onChange={() => {
                                      const updated = { ...jobPortalPermissions };
                                      updated[selectedRoleForPermissions][resource.id].update = !perms.update;
                                      setJobPortalPermissions(updated);
                                      triggerToast(`Updated UPDATE permission for ${resource.name}`);
                                    }}
                                    className="rounded text-sky-600 focus:ring-sky-500 h-4 w-4"
                                  />
                                </td>

                                {/* DELETE */}
                                <td className="p-3 text-center">
                                  <input
                                    type="checkbox"
                                    checked={perms.delete}
                                    onChange={() => {
                                      const updated = { ...jobPortalPermissions };
                                      updated[selectedRoleForPermissions][resource.id].delete = !perms.delete;
                                      setJobPortalPermissions(updated);
                                      triggerToast(`Updated DELETE permission for ${resource.name}`);
                                    }}
                                    className="rounded text-sky-600 focus:ring-sky-500 h-4 w-4"
                                  />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN: MASTER DATA */}
              {activeTab === 'master' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Job Categories list */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Job Categories Tags</h3>
                    <div className="flex gap-2">
                      <input
                        id="new-category-input"
                        type="text"
                        placeholder="Add new category tag..."
                        className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById('new-category-input') as HTMLInputElement;
                          const val = input.value.trim();
                          if (val) {
                            setCategories([...categories, val]);
                            input.value = '';
                            triggerToast('Added category tag successfully!');
                          }
                        }}
                        className="bg-sky-600 text-white rounded-xl px-3 text-xs font-bold hover:bg-sky-500"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map(cat => (
                        <span key={cat} className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 rounded-lg px-2.5 py-1 text-xs font-bold">
                          {cat}
                          <button onClick={() => setCategories(categories.filter(c => c !== cat))} className="text-slate-400 hover:text-slate-600"><X size={12} /></button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skills tags list */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                    <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Core Skills Tags</h3>
                    <div className="flex gap-2">
                      <input
                        id="new-skill-input"
                        type="text"
                        placeholder="Add new skill tag..."
                        className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          const input = document.getElementById('new-skill-input') as HTMLInputElement;
                          const val = input.value.trim();
                          if (val) {
                            setSkills([...skills, val]);
                            input.value = '';
                            triggerToast('Added skills tag successfully!');
                          }
                        }}
                        className="bg-sky-600 text-white rounded-xl px-3 text-xs font-bold hover:bg-sky-500"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map(sk => (
                        <span key={sk} className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 rounded-lg px-2.5 py-1 text-xs font-bold">
                          {sk}
                          <button onClick={() => setSkills(skills.filter(s => s !== sk))} className="text-indigo-400 hover:text-indigo-600"><X size={12} /></button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ADMIN: SITE SETTINGS */}
              {activeTab === 'settings' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="text-sm font-bold text-slate-800">Global site configuration</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <input type="checkbox" className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                      Enable Maintenance Mode
                    </label>
                    <label className="flex items-center gap-3 text-xs font-semibold text-slate-700">
                      <input type="checkbox" defaultChecked className="rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                      Enforce strict 10-digit phone checks across registration
                    </label>
                  </div>
                  <button onClick={() => triggerToast('Site settings updated!')} className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500">
                    Save settings
                  </button>
                </div>
              )}
            </div>
          )}

        </main>
      </div>

      {/* ─────────────────────────────────────────────────────────────────────────────
          MODAL DIALOGS (PORTABLE FOR DYNAMIC UI STATES)
          ───────────────────────────────────────────────────────────────────────────── */}
      {/* MODAL: POST JOB */}
      {activeModal === 'postjob' && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4 animate-float">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Post New Job Listing</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            
            <form
              onSubmit={e => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const newJob = {
                  id: `job-${Date.now()}`,
                  title: formData.get('title') as string,
                  companyName: 'TechCorp Solutions',
                  location: formData.get('location') as string,
                  type: formData.get('type') as string,
                  salary: formData.get('salary') as string,
                  category: formData.get('category') as string,
                  skills: formData.get('skills') as string,
                  description: formData.get('description') as string,
                  status: 'Active',
                  applicantsCount: 0,
                  employerId: 'employer-1',
                  createdAt: new Date().toISOString().substring(0, 10)
                };
                setJobs([newJob, ...jobs]);
                setActiveModal(null);
                triggerToast('Job listing published successfully!');
              }}
              className="space-y-4 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Job Title *</label>
                  <input name="title" required placeholder="React Developer" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Location *</label>
                  <input name="location" required placeholder="San Francisco, CA" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Job Type *</label>
                  <select name="type" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white">
                    <option>Full-time</option>
                    <option>Contract</option>
                    <option>Part-time</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Salary Bracket *</label>
                  <input name="salary" required placeholder="$120,000 - $140,000" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Category *</label>
                  <select name="category" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white">
                    {categories.map(cat => <option key={cat}>{cat}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Required Skills *</label>
                  <input name="skills" required placeholder="React, TypeScript" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider">Description *</label>
                <textarea name="description" required rows={3} placeholder="Provide details on duties..." className="w-full rounded-xl border border-slate-200 p-3 text-xs" />
              </div>

              <div className="pt-2 flex gap-2">
                <button type="submit" className="flex-1 bg-sky-600 text-white rounded-xl py-2.5 font-bold hover:bg-sky-500">
                  Publish Posting
                </button>
                <button type="button" onClick={() => setActiveModal(null)} className="px-4 border border-slate-200 rounded-xl hover:bg-slate-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: RESCHEDULE INTERVIEW */}
      {activeModal === 'reschedule' && selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Request Meeting Reschedule</h3>
              <button onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600"><X size={16} /></button>
            </div>
            <form
              onSubmit={e => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const newDate = formData.get('date') as string;
                const newSlot = formData.get('slot') as string;
                
                setInterviews(interviews.map(i => i.id === selectedItem.id ? { ...i, date: newDate, timeSlot: newSlot } : i));
                setActiveModal(null);
                setSelectedItem(null);
                triggerToast('Interview reschedule request sent successfully!');
              }}
              className="space-y-3 text-xs"
            >
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider">Preferred Date</label>
                <input name="date" type="date" required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider">Preferred Time Slot</label>
                <select name="slot" className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white">
                  <option>09:00 AM - 10:00 AM</option>
                  <option>10:00 AM - 11:00 AM</option>
                  <option>01:00 PM - 02:00 PM</option>
                  <option>02:00 PM - 03:00 PM</option>
                </select>
              </div>
              <div className="pt-2 flex gap-2">
                <button type="submit" className="flex-1 bg-sky-600 text-white rounded-xl py-2 font-bold hover:bg-sky-500">
                  Send Request
                </button>
                <button type="button" onClick={() => { setActiveModal(null); setSelectedItem(null); }} className="px-3 border border-slate-200 rounded-xl hover:bg-slate-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: VIEW DETAILS */}
      {activeModal === 'viewdetails' && selectedItem && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4 animate-float">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                {selectedItem.__type === 'company' && 'Company Details'}
                {selectedItem.__type === 'employer' && 'Employer Details'}
                {selectedItem.__type === 'candidate' && 'Candidate Details'}
                {selectedItem.__type === 'job' && 'Job Moderation Details'}
              </h3>
              <button 
                onClick={() => { setActiveModal(null); setSelectedItem(null); }} 
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="space-y-3 text-xs">
              {selectedItem.__type === 'company' && (
                <div className="space-y-2">
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Company Name</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.name}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Industry Field</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.industry}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Website</span>
                    <a href={selectedItem.website} target="_blank" rel="noreferrer" className="text-sky-600 hover:underline font-semibold font-mono">{selectedItem.website}</a>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Active Jobs</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.jobsCount || 0} active listings</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Status</span>
                    <span className={cn(
                      'rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider inline-block mt-1',
                      selectedItem.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    )}>
                      {selectedItem.status}
                    </span>
                  </div>
                </div>
              )}

              {selectedItem.__type === 'employer' && (
                <div className="space-y-2">
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Employer Name</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.name}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Associated Company</span>
                    <span className="text-sky-600 font-bold">{selectedItem.company}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Email Address</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.email}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Designation</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.designation}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Joined Date</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.joinedDate}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Status</span>
                    <span className="bg-emerald-100 text-emerald-800 rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider inline-block mt-1">
                      {selectedItem.status}
                    </span>
                  </div>
                </div>
              )}

              {selectedItem.__type === 'candidate' && (
                <div className="space-y-2">
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Candidate Name</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.name}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Email Address</span>
                    <span className="text-sky-600 font-semibold">{selectedItem.email}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Phone Number</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.phone}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Skills Profile</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedItem.skills.split(',').map((skill: string) => (
                        <span key={skill} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-medium">{skill.trim()}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Status</span>
                    <span className="bg-emerald-100 text-emerald-800 rounded px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider inline-block mt-1">
                      {selectedItem.status}
                    </span>
                  </div>
                </div>
              )}

              {selectedItem.__type === 'job' && (
                <div className="space-y-2">
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Job Title</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.title}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Company Name</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.companyName}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Location</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.location || 'Remote'}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Salary / Package</span>
                    <span className="text-slate-900 font-semibold font-mono">{selectedItem.salary || 'Competitive'}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Category</span>
                    <span className="text-slate-900 font-semibold">{selectedItem.category || 'Software Engineering'}</span>
                  </div>
                  {selectedItem.skills && (
                    <div>
                      <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Required Skills</span>
                      <span className="text-slate-900 font-semibold">{selectedItem.skills}</span>
                    </div>
                  )}
                  {selectedItem.description && (
                    <div>
                      <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Job Description</span>
                      <p className="text-slate-600 mt-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100 leading-relaxed max-h-32 overflow-y-auto">{selectedItem.description}</p>
                    </div>
                  )}
                  <div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider block text-[10px]">Flag Status</span>
                    <span className={cn(
                      'rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider inline-block mt-1',
                      selectedItem.status === 'Flagged' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-500'
                    )}>
                      {selectedItem.status}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => { setActiveModal(null); setSelectedItem(null); }} 
                className="bg-slate-900 text-white rounded-xl px-5 py-2 text-xs font-bold hover:bg-slate-800"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <aside className="fixed inset-y-0 left-0 w-64 bg-slate-950 flex flex-col z-50">
            <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800">
              <JobPortalLogo size="sm" variant="light" />
              <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            
            <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
              {activeRoleMenus.map((menu) => {
                const Icon = menu.icon;
                const isActive = activeTab === menu.id;
                return (
                  <button
                    key={menu.id}
                    onClick={() => {
                      setActiveTab(menu.id);
                      setMobileMenuOpen(false);
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 text-xs font-bold rounded-xl transition-all',
                      isActive ? 'bg-sky-600/15 text-sky-400 border-l-4 border-sky-500' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
                    )}
                  >
                    <Icon size={18} />
                    <span>{menu.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

    </div>
  );
}
