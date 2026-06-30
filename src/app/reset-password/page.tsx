'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, ArrowLeft, CheckCircle } from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-body">
      <div className="w-full max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl p-8">
        <div className="flex justify-center mb-6">
          <JobPortalLogo size="md" variant="dark" />
        </div>

        {submitted ? (
          <div className="text-center space-y-4">
            <div className="mx-auto h-12 w-12 text-emerald-500 bg-emerald-50 rounded-full flex items-center justify-center">
              <CheckCircle size={28} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">Password configured</h2>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              Your password has been successfully configured. You may now proceed to log in with your updated credentials.
            </p>
            <div className="pt-4">
              <Link href="/login" className="inline-flex items-center justify-center w-full rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-sky-500 transition-colors">
                Proceed to Login
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl font-extrabold text-slate-900">Configure Password</h2>
              <p className="text-xs text-slate-500">
                Please enter and confirm your updated security password below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-semibold">
                  {error}
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="pass" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    id="pass"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="conf" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    id="conf"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-sky-500 transition-colors disabled:opacity-55"
              >
                {loading ? 'Configuring password...' : 'Configure New Password'}
              </button>
            </form>

            <div className="text-center border-t border-slate-100 pt-4">
              <Link href="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-500 transition-colors">
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
