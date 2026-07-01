'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Briefcase, ArrowRight, UserCheck, ShieldCheck, Mail, Lock, Phone, User } from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<'candidate' | 'employer'>('candidate');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Employer optional fields
  const [companyName, setCompanyName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [designation, setDesignation] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [checkingEmail, setCheckingEmail] = useState(false);

  const handleEmailBlur = async () => {
    setEmailError('');
    if (!email || !email.includes('@')) return;
    setCheckingEmail(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, _checkOnly: true }),
      });
      const json = await res.json();
      if (res.status === 409 || (json.error && json.error.toLowerCase().includes('already'))) {
        setEmailError('This email is already registered. Please login or try another.');
      }
    } catch {
      // ignore
    } finally {
      setCheckingEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailError) return;
    setLoading(true);
    setError('');

    const cleanedPhone = phone.replace(/\D/g, '');
    if (cleanedPhone.length !== 10) {
      setError('Phone number must be exactly 10 digits');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          name,
          email,
          phone: cleanedPhone,
          password,
          confirmPassword,
          companyName: role === 'employer' ? companyName : undefined,
          companyWebsite: role === 'employer' ? companyWebsite : undefined,
          designation: role === 'employer' ? designation : undefined,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Registration failed');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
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
 
        <div className="relative z-10 max-w-md bg-slate-950/40 backdrop-blur-lg rounded-[24px] p-8 border border-white/10 shadow-2xl space-y-4">
          <h2 className="text-3xl font-black leading-tight tracking-tight">
            Create your account <br />
            and configure your <br />
            recruitment workspace.
          </h2>
          <p className="text-slate-300 text-xs font-semibold leading-relaxed">
            Begin matching with companies or publishing jobs today. Gain access to custom dashboards, pipeline kanbans, calendar slots, and analytics charts.
          </p>
        </div>
 
        <div className="relative z-10 flex items-center gap-2.5 text-xs text-slate-300 font-bold bg-slate-950/60 py-2.5 px-4 rounded-xl border border-white/10 w-fit">
          <ShieldCheck className="text-sky-500" size={16} /> Secure cookie-based registration check
        </div>
      </div>

      {/* Right Registration Panel */}
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 bg-white">
        <div className="mx-auto w-full max-w-md">
          <div className="lg:hidden mb-6">
            <JobPortalLogo size="md" variant="dark" />
          </div>

          <div>
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Register</h2>
            <p className="mt-1.5 text-xs font-bold text-slate-500">
              Create your candidate profile or employer account to start sourcing.
            </p>
          </div>

          {/* Role Choice Switcher */}
          <div className="mt-6">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wider mb-2">Register As</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRole('candidate')}
                className={`py-3 px-3 text-xs font-black rounded-xl border text-center transition-all ${
                  role === 'candidate'
                    ? 'border-sky-500 bg-sky-50/50 text-sky-600 ring-2 ring-sky-500/10'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Candidate
              </button>
              <button
                type="button"
                onClick={() => setRole('employer')}
                className={`py-3 px-3 text-xs font-black rounded-xl border text-center transition-all ${
                  role === 'employer'
                    ? 'border-sky-500 bg-sky-50/50 text-sky-600 ring-2 ring-sky-500/10'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Employer
              </button>
            </div>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-semibold">
                {error}
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="name" className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
                  onBlur={handleEmailBlur}
                  placeholder="name@company.com"
                  className={`w-full rounded-xl border pl-11 pr-4 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold ${
                    emailError ? 'border-red-400 focus:ring-red-100' : 'border-slate-200'
                  }`}
                />
              </div>
              {checkingEmail && <p className="text-[10px] text-slate-400 font-bold">Verifying availability...</p>}
              {emailError && <p className="text-[10px] text-red-600 font-bold mt-1">{emailError}</p>}
            </div>

            <div className="space-y-1">
              <label htmlFor="phone" className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit number"
                  className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                />
              </div>
            </div>

            {/* Role-Specific Fields */}
            {role === 'employer' && (
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Company Information</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label htmlFor="companyName" className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Company Name</label>
                    <input
                      id="companyName"
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="TechCorp"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none font-semibold"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="designation" className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Designation</label>
                    <input
                      id="designation"
                      type="text"
                      required
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="Recruiter"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none font-semibold"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label htmlFor="companyWebsite" className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Company Website</label>
                  <input
                    id="companyWebsite"
                    type="url"
                    required
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    placeholder="https://techcorp.solutions"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none font-semibold"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label htmlFor="pass" className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    id="pass"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label htmlFor="conf" className="block text-[10px] font-black text-slate-500 uppercase tracking-wider">Confirm</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    id="conf"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-3 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400 font-semibold"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center rounded-xl bg-sky-500 px-4 py-3 text-xs font-extrabold text-white shadow-md shadow-sky-500/10 hover:bg-sky-600 hover:shadow-lg transition-all disabled:opacity-55 uppercase tracking-wider"
            >
              {loading ? 'Creating Account...' : 'Register Account'}
            </button>
          </form>

          <div className="mt-6 text-center text-xs">
            <span className="text-slate-500 font-semibold">Already have an account? </span>
            <Link href="/login" className="font-extrabold text-sky-500 hover:text-sky-600 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
