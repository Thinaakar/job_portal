'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';
import { JobPortalLogo } from '@/components/ui/jobportal-logo';

export default function VerifyEmailPage() {
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);

  const handleResend = () => {
    setLoading(true);
    setResent(false);
    setTimeout(() => {
      setLoading(false);
      setResent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-body">
      <div className="w-full max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl p-8">
        <div className="flex justify-center mb-6">
          <JobPortalLogo size="md" variant="dark" />
        </div>

        <div className="text-center space-y-5">
          <div className="mx-auto h-12 w-12 text-sky-600 bg-sky-50 rounded-full flex items-center justify-center animate-pulse">
            <Mail size={28} />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900">Verify your email</h2>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
            We have sent a verification code link to your registered email address. Please click the link to verify your profile and activate your workspace.
          </p>

          {resent && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-800 flex items-center justify-center gap-2">
              <CheckCircle2 size={16} /> Verification email resent successfully!
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={handleResend}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-100 border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 transition-colors disabled:opacity-55"
            >
              {loading ? (
                <>
                  <RefreshCw className="animate-spin" size={14} /> Resending...
                </>
              ) : (
                'Resend Verification Email'
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-between text-xs font-bold">
            <Link href="/login" className="inline-flex items-center gap-1.5 text-sky-600 hover:text-sky-500 transition-colors">
              <ArrowLeft size={14} /> Back to Sign In
            </Link>
            <Link href="/dashboard" className="text-slate-500 hover:text-slate-700 transition-colors">
              Skip for now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
