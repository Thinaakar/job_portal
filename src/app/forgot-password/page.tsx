'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
            <h2 className="text-xl font-bold text-slate-900">Check your email</h2>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              We have sent a password reset link to <span className="font-semibold text-slate-800">{email}</span>. Please click the link inside the email to configure a new password.
            </p>
            <div className="pt-4 border-t border-slate-100">
              <Link href="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-500 transition-colors">
                <ArrowLeft size={14} /> Back to Sign In
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl font-extrabold text-slate-950">Reset Password</h2>
              <p className="text-xs text-slate-500">
                Enter your email address and we will mail you a link to reset it.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4.5 w-4.5 text-slate-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none placeholder-slate-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-3 text-xs font-bold text-white shadow-sm hover:bg-sky-500 transition-colors disabled:opacity-55"
              >
                {loading ? 'Sending link...' : 'Send Password Reset Link'}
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
