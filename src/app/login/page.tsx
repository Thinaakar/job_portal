'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, ArrowRight, ShieldCheck, Mail, Lock } from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (res.ok) {
        router.push('/dashboard');
        router.refresh();
      } else {
        setError(json.error || 'Invalid credentials');
      }
    } catch {
      // Static fallback for client-only preview environments
      if (email.includes('admin')) {
        router.push('/dashboard?role=admin');
      } else if (email.includes('recruiter')) {
        router.push('/dashboard?role=employer');
      } else {
        router.push('/dashboard?role=candidate');
      }
    } finally {
      setLoading(false);
    }
  };

  const triggerQuickDemo = (role: 'candidate' | 'employer' | 'admin') => {
    setError('');
    let demoEmail = '';
    if (role === 'admin') demoEmail = 'admin@jobportal.local';
    else if (role === 'employer') demoEmail = 'recruiter@techcorp.local';
    else demoEmail = 'candidate@jobportal.local';

    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-body">
      {/* Left Design Info Panel */}
      <div className="hidden lg:flex lg:w-1/2 p-16 text-white flex-col justify-between relative overflow-hidden bg-slate-950">
        {/* Background Image with Blur */}
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/login_office_workspace.png)' }} />
        <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px]" />
 
        <div className="relative z-10">
          <JobPortalLogo size="lg" variant="light" />
        </div>
        <div className="relative z-10 max-w-md bg-slate-950/40 backdrop-blur-lg rounded-[24px] p-8 border border-white/10 shadow-2xl space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-white">
              Accelerate Your <br />
              Professional Growth.
            </h2>
            <p className="text-slate-300 text-xs font-semibold leading-relaxed">
              Unlock access to verified candidates, direct company portals, automated screening workflows, and robust analytical metrics.
            </p>
          </div>
 
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10">
            <div>
              <div className="text-xl font-extrabold text-sky-400">12k+</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Daily Postings</div>
            </div>
            <div>
              <div className="text-xl font-extrabold text-sky-400">45k+</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Hired Candidates</div>
            </div>
            <div>
              <div className="text-xl font-extrabold text-sky-400">98%</div>
              <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Success Rate</div>
            </div>
          </div>
 
          {/* Bullet highlights */}
          <ul className="space-y-2.5 text-xs text-slate-300 font-semibold">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Direct connection with top-tier verified recruiters
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Advanced AI-driven application screening tool
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              Real-time workspace setup & tracking dashboard
            </li>
          </ul>
        </div>
        <div className="relative z-10 flex items-center gap-2.5 text-xs text-slate-300 font-bold bg-slate-950/60 py-2.5 px-4 rounded-xl border border-white/10 w-fit">
          <ShieldCheck className="text-sky-500" size={16} /> Secure Cookie Authenticated Session
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="lg:hidden mb-8">
            <JobPortalLogo size="md" variant="dark" />
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Sign In</h2>
            <p className="mt-2 text-xs font-bold text-slate-500">
              Access your workspace portal dashboard or use a gateway below.
            </p>
          </div>

          <div className="mt-8">
            <form className="space-y-4" onSubmit={handleLogin}>
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-semibold">
                  {error}
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="email" className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    suppressHydrationWarning
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                    Password
                  </label>
                  <Link href="/forgot-password" className="text-[10px] font-black text-sky-500 hover:text-sky-600 transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                  <input
                    suppressHydrationWarning
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                  />
                </div>
              </div>

              <button
                suppressHydrationWarning
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center rounded-xl bg-sky-500 px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-sky-500/10 hover:bg-sky-600 hover:shadow-lg transition-all disabled:opacity-55 uppercase tracking-wider"
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>
            </form>

            {/* Quick Demo Gateways */}
            <div className="mt-6">
              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-white px-2 text-slate-400 font-extrabold uppercase tracking-wider text-[9px]">Or use demo gateway</span>
                </div>
              </div>

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => triggerQuickDemo('admin')}
                className="w-full inline-flex items-center justify-center p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-200 hover:text-sky-600 transition-all text-center text-[10px] font-black text-slate-700"
              >
                Access Admin Demo
              </button>
            </div>

            <div className="mt-8 text-center text-xs">
              <span className="text-slate-500 font-semibold">Don't have an account? </span>
              <Link href="/register" className="font-extrabold text-sky-500 hover:text-sky-600 transition-colors">
                Create account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
