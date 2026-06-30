'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import {
  Search,
  MapPin,
  Briefcase,
  TrendingUp,
  Building,
  Users,
  Compass,
  ArrowRight,
  ShieldAlert,
  Terminal,
  FileText,
  UserCheck,
  ExternalLink,
  Laptop,
  ChevronDown,
  User,
  Star,
  Heart
} from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

const MOCK_CATEGORIES = [
  { name: 'Software Engineering', openJobs: '1,240 jobs', icon: Terminal },
  { name: 'Design & Creative', openJobs: '480 jobs', icon: Compass },
  { name: 'Product Management', openJobs: '320 jobs', icon: Briefcase },
  { name: 'Marketing & Sales', openJobs: '850 jobs', icon: TrendingUp },
];

const MOCK_JOBS = [
  {
    id: 'job-1',
    title: 'Senior React Developer',
    company: 'TechCorp Solutions',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Full-time',
    salary: '$120k - $140k',
    tags: ['React', 'TypeScript', 'Tailwind'],
    description: 'We are looking for a Senior React Developer to join our frontend team. You will lead the development of our flagship SaaS dashboard.',
  },
  {
    id: 'job-2',
    title: 'Full Stack Engineer (Next.js & Node)',
    company: 'InnovateLabs',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100k - $130k',
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
    description: 'Join our fast-growing startup to build next-generation collaboration tools. Work across the full stack with rich UI and animations.',
  },
  {
    id: 'job-3',
    title: 'UI/UX Designer',
    company: 'DesignFlow Studio',
    location: 'New York, NY',
    type: 'Contract',
    salary: '$80 - $100 / hr',
    tags: ['Figma', 'SaaS', 'Design System'],
    description: 'Seeking a product designer to overhaul our candidate experience. Experience building complex dashboards is highly preferred.',
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<typeof MOCK_JOBS[0] | null>(null);

  const filteredJobs = MOCK_JOBS.filter(
    (job) =>
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleQuickDemo = async (role: 'candidate' | 'employer' | 'admin') => {
    // Attempt authentication with predefined credentials
    let email = '';
    if (role === 'admin') email = 'admin@jobportal.local';
    else if (role === 'employer') email = 'recruiter@techcorp.local';
    else email = 'candidate@jobportal.local';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: 'password123' }),
      });
      if (res.ok) {
        router.push('/dashboard');
        router.refresh();
      } else {
        // Fallback for purely client-side static mode
        router.push(`/dashboard?role=${role}`);
      }
    } catch {
      // Fallback
      router.push(`/dashboard?role=${role}`);
    }
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-sky-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <JobPortalLogo size="lg" variant="dark" />
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-700">
            <a href="#" className="text-sky-500 flex items-center gap-1 hover:text-sky-600 transition-colors">
              Home <span className="h-1.5 w-1.5 rounded-full bg-sky-500 inline-block" />
            </a>
            <a href="#jobs-section" className="hover:text-sky-500 transition-colors flex items-center gap-1">
              Jobboard <ChevronDown size={14} className="text-slate-400" />
            </a>
            <a href="#categories-section" className="hover:text-sky-500 transition-colors">About</a>
            <a href="#demo-section" className="hover:text-sky-500 transition-colors flex items-center gap-1">
              Pages <ChevronDown size={14} className="text-slate-400" />
            </a>
            <a href="#categories-section" className="hover:text-sky-500 transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <button suppressHydrationWarning className="text-slate-600 hover:text-sky-500 p-2 transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <Link href="/login" className="text-slate-600 hover:text-sky-500 p-2 transition-colors" aria-label="Account">
              <User size={20} />
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-sky-500/20 hover:bg-sky-600 hover:shadow-lg transition-all">
              POST A JOB
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            
            {/* Left Column: Image Container with floating badges */}
            <div className="lg:col-span-6 relative flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-[32px]">
                {/* Main Smiling Man Image */}
                <div className="w-full h-full rounded-[32px] overflow-hidden border border-slate-200/50 shadow-2xl relative bg-slate-100">
                  <img 
                    src="/hero_smiling_man.png" 
                    alt="Find your dream job" 
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Subtle vignette/gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-transparent to-transparent" />
                </div>



                {/* Floating Badge 2: Star Reviews */}
                <div className="absolute bottom-6 -left-6 z-20 w-56 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl animate-float-delayed">
                  <div className="flex items-center gap-3">
                    {/* Avatars */}
                    <div className="flex -space-x-2">
                      <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-300 overflow-hidden shadow-sm">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div className="h-8 w-8 rounded-full border-2 border-white bg-slate-400 overflow-hidden shadow-sm">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" alt="avatar" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800 leading-none">1,234+</h4>
                      <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-wide">4.98 Star Reviews</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Copy & Search Form */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-1.5 text-[10px] font-black text-sky-600 tracking-wider uppercase">
                EXPLORE OVER 1.3 MILLION JOB VACANCIES WAITING FOR YOU!
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.12]">
                <span className="text-sky-500">Find the Job</span> You've <br />
                Been Dreaming Of!
              </h1>
              <p className="text-base text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Browse our job listings to find opportunities just for you. Start your journey today and make your dream job a reality!
              </p>

              {/* Search Widget */}
              <div className="mx-auto lg:mx-0 max-w-xl rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-200/40">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-[1.2]">
                    <Search className="absolute left-3.5 top-3 h-5 w-5 text-slate-400" />
                    <input
                      suppressHydrationWarning
                      type="text"
                      placeholder="Job Title"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-xl border-0 py-3 pl-11 pr-4 text-sm text-slate-950 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                    />
                  </div>
                  <div className="relative flex-1 border-t sm:border-t-0 sm:border-l border-slate-200">
                    <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                    <select
                      suppressHydrationWarning
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      className="w-full rounded-xl border-0 py-3 pl-11 pr-8 text-sm text-slate-950 focus:ring-2 focus:ring-sky-500 focus:outline-none bg-transparent appearance-none font-semibold cursor-pointer"
                    >
                      <option value="">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="On-site">On-site</option>
                    </select>
                    <ChevronDown className="absolute right-3.5 top-4 h-4 w-4 text-slate-400 pointer-events-none" />
                  </div>
                  <a
                    href="#jobs-section"
                    className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-xs font-extrabold text-white shadow-md shadow-sky-500/20 hover:bg-sky-600 hover:shadow-lg transition-all gap-2 shrink-0 uppercase tracking-wider"
                  >
                    SEARCH A JOB <Search size={14} />
                  </a>
                </div>
              </div>

              {/* Popular Tags */}
              <div className="text-xs text-slate-500 flex flex-wrap items-center justify-center lg:justify-start gap-1.5 pt-2">
                <span className="font-bold text-slate-700">Popular:</span>
                {['Salesperson', 'Marketing Specialist', 'Software Engineer'].map((tag) => (
                  <button
                    suppressHydrationWarning
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="text-sky-600 hover:text-sky-800 transition-colors font-bold"
                  >
                    {tag},
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Grayscale Partner Logos Row */}
          <div className="mt-20 border-t border-slate-200/80 pt-12">
            <div className="flex flex-wrap items-center justify-center lg:justify-between gap-10 opacity-30 grayscale contrast-200">
              <span className="text-xl font-black tracking-widest text-slate-950 uppercase">slack</span>
              <span className="text-xl font-black tracking-widest text-slate-950">PayPal</span>
              <span className="text-xl font-black tracking-widest text-slate-950">Dropbox</span>
              <span className="text-xl font-black tracking-widest text-slate-950 lowercase">stripe</span>
              <span className="text-xl font-black tracking-widest text-slate-950">Google</span>
            </div>
          </div>

        </div>
      </section>

      {/* Quick Demo Gateways Section */}
      <section id="demo-section" className="py-20 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              One-Click Role-Based Quick Demo Gateways
            </h2>
            <p className="text-slate-500 text-sm font-medium">
              Explore the entire app. Choose a dashboard gateway to inspect role-specific UI layouts, tables, calendars, settings, and charts.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Candidate Box */}
            <div className="relative rounded-2xl border border-slate-200 p-6 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md">
              <div>
                <div className="h-10 w-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Users size={20} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-sky-500 transition-colors">
                  Candidate Workspace
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed font-semibold">
                  Interactive job feed search, status pipelines, interviews scheduler, resume builder fields, and profile preferences UI.
                </p>
                <div className="mt-4 space-y-1 bg-white p-3 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-600">
                  <div><span className="font-semibold text-slate-700">Role:</span> Candidate</div>
                  <div><span className="font-semibold text-slate-700">Mock User:</span> John Doe</div>
                </div>
              </div>
              <button
                suppressHydrationWarning
                onClick={() => handleQuickDemo('candidate')}
                className="mt-6 inline-flex items-center justify-center w-full rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-600 transition-colors gap-2"
              >
                Enter Candidate Portal <ArrowRight size={14} />
              </button>
            </div>

            {/* Employer Box */}
            <div className="relative rounded-2xl border border-slate-200 p-6 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md">
              <div>
                <div className="h-10 w-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Building size={20} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Employer Dashboard
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed font-semibold">
                  Manage active listings, candidates pipelines Kanban board, invite tool for interviews, reports, and company editor fields.
                </p>
                <div className="mt-4 space-y-1 bg-white p-3 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-600">
                  <div><span className="font-semibold text-slate-700">Role:</span> Employer</div>
                  <div><span className="font-semibold text-slate-700">Company:</span> TechCorp Solutions</div>
                </div>
              </div>
              <button
                suppressHydrationWarning
                onClick={() => handleQuickDemo('employer')}
                className="mt-6 inline-flex items-center justify-center w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-500 transition-colors gap-2"
              >
                Enter Employer Portal <ArrowRight size={14} />
              </button>
            </div>

            {/* Admin Box */}
            <div className="relative rounded-2xl border border-slate-200 p-6 bg-slate-50/50 hover:bg-slate-50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md">
              <div>
                <div className="h-10 w-10 rounded-xl bg-slate-900 text-slate-200 flex items-center justify-center">
                  <UserCheck size={20} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-slate-950 transition-colors">
                  System Admin Center
                </h3>
                <p className="mt-2 text-xs text-slate-500 leading-relaxed font-semibold">
                  Global metrics graphs, companies verification system, jobs moderation list, master data tags, and roles & permissions matrix config.
                </p>
                <div className="mt-4 space-y-1 bg-white p-3 rounded-lg border border-slate-200 text-[11px] font-mono text-slate-600">
                  <div><span className="font-semibold text-slate-700">Role:</span> Super Admin</div>
                  <div><span className="font-semibold text-slate-700">Access:</span> Global Moderation</div>
                </div>
              </div>
              <button
                suppressHydrationWarning
                onClick={() => handleQuickDemo('admin')}
                className="mt-6 inline-flex items-center justify-center w-full rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition-colors gap-2"
              >
                Enter Admin Portal <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Job Board Section */}
      <section id="jobs-section" className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Explore Open Roles</h2>
              <p className="text-slate-500 text-sm mt-1 font-semibold">Showing verified active opportunities from premium companies.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-bold">Quick filters:</span>
              <button
                suppressHydrationWarning
                onClick={() => setSearchQuery('')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  !searchQuery ? 'bg-sky-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                All
              </button>
              <button
                suppressHydrationWarning
                onClick={() => setSearchQuery('React')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  searchQuery === 'React' ? 'bg-sky-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                React
              </button>
              <button
                suppressHydrationWarning
                onClick={() => setSearchQuery('Remote')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  searchQuery === 'Remote' ? 'bg-sky-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                Remote
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Job List Feed */}
            <div className="lg:col-span-7 space-y-4">
              {filteredJobs.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                  <div className="mx-auto h-12 w-12 text-slate-400 flex items-center justify-center">
                    <Briefcase size={32} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-950">No jobs found</h3>
                  <p className="mt-2 text-xs text-slate-500 font-semibold">Try modifying your search criteria or tags filter.</p>
                </div>
              ) : (
                filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`rounded-2xl border bg-white p-5 cursor-pointer transition-all hover:border-sky-300 hover:shadow-md ${
                      selectedJob?.id === job.id ? 'border-sky-500 ring-2 ring-sky-500/10' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900 hover:text-sky-500 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-xs font-bold text-sky-500 mt-0.5">{job.company}</p>
                      </div>
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                        {job.type}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-slate-500 line-clamp-2 font-medium">{job.description}</p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {job.tags.map((tag) => (
                          <span key={tag} className="rounded bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                        <MapPin size={14} className="text-slate-400" /> {job.location}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Job Details Drawer Panel */}
            <div className="lg:col-span-5">
              {selectedJob ? (
                <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-black text-slate-950">{selectedJob.title}</h3>
                      <p className="text-xs font-bold text-sky-500 mt-0.5">{selectedJob.company}</p>
                    </div>
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="text-slate-450 hover:text-slate-600 text-xs font-bold"
                    >
                      Close
                    </button>
                  </div>

                  <div className="mt-4 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <MapPin size={14} className="text-slate-400" /> <span className="font-bold text-slate-700">Location:</span> {selectedJob.location}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <Briefcase size={14} className="text-slate-400" /> <span className="font-bold text-slate-700">Job Type:</span> {selectedJob.type}
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <span className="font-mono text-slate-400 font-bold">$</span> <span className="font-bold text-slate-700">Salary:</span> {selectedJob.salary}
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400">Job Description</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">{selectedJob.description}</p>
                  </div>

                  <form onSubmit={handleApply} className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">Cover Letter Notes</label>
                      <textarea
                        rows={3}
                        placeholder="Why are you a good fit for this role?"
                        className="w-full rounded-xl border border-slate-200/80 p-3 text-xs focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-600 transition-colors"
                    >
                      Submit Quick Application
                    </button>
                  </form>
                </div>
              ) : (
                <div className="sticky top-24 rounded-2xl border border-slate-200 border-dashed bg-slate-50 p-12 text-center">
                  <div className="mx-auto h-10 w-10 text-slate-400 flex items-center justify-center">
                    <Compass size={24} />
                  </div>
                  <h4 className="mt-3 text-xs font-bold text-slate-700">Select a Job</h4>
                  <p className="mt-1 text-[11px] text-slate-400 font-semibold">Click on any posting in the list to view key details, requirements, and apply.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section id="categories-section" className="py-20 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-2 mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Sought-after Fields</h2>
            <p className="text-slate-500 text-sm font-semibold">Discover open opportunities across core sectors.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MOCK_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.name} className="group rounded-2xl border border-slate-200 p-6 bg-slate-50/50 hover:bg-white hover:border-sky-300 hover:shadow-md transition-all">
                  <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-slate-900 group-hover:text-sky-500 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-slate-400 font-bold uppercase tracking-wider">{cat.openJobs}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <JobPortalLogo size="sm" variant="light" />
          <div className="text-xs text-slate-500 font-semibold">
            &copy; 2026 WORKHUNT Portal. Built as a premium Next.js UI kit.
          </div>
        </div>
      </footer>
    </div>
  );
}
