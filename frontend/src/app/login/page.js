'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { ShieldAlert, Loader2 } from 'lucide-react';
import { useEffect } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { admin, loading, loginSuccess } = useAuth();
  const router = useRouter();

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (!loading && admin) {
      router.replace('/');
    }
  }, [admin, loading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(email, password);
      loginSuccess({ email });
      router.replace('/');
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed. Try again.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  // Show nothing while checking auth state
  if (loading || admin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-6 h-6 text-green-600/40 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh] animate-fade-in">
      <div className="w-full max-w-sm">

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <ShieldAlert className="w-10 h-10 text-green-500 mb-3" />
          <h1 className="text-xl font-semibold text-green-400 tracking-widest">
            HONEYPOT
          </h1>
          <p className="text-green-600/40 text-xs tracking-widest mt-1 uppercase">
            Admin Access
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {/* Email */}
          <div>
            <label className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1.5 block">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full bg-green-950/20 border border-green-900/50 rounded-md px-3.5 py-2.5 text-sm text-green-400 placeholder-green-700/40 focus:outline-none focus:border-green-700/60 transition-colors"
              placeholder="admin@honeypot.io"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1.5 block">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full bg-green-950/20 border border-green-900/50 rounded-md px-3.5 py-2.5 text-sm text-green-400 placeholder-green-700/40 focus:outline-none focus:border-green-700/60 transition-colors"
              placeholder="••••••••"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="text-red-400/80 text-xs bg-red-500/5 border border-red-900/30 rounded-md px-3 py-2">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-500/10 border border-green-900/50 hover:border-green-700/50 hover:bg-green-500/15 text-green-400 text-sm font-medium py-2.5 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Authenticating...
              </>
            ) : (
              'Sign in'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
