'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth';
import { ShieldAlert } from 'lucide-react';

// Wrap any page that requires authentication.
// Shows a loading indicator while checking, redirects to /login if not authed.
export default function AuthGuard({ children }) {
  const { admin, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !admin) {
      router.replace('/login');
    }
  }, [admin, loading, router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <ShieldAlert className="w-10 h-10 text-green-600/40 animate-blink" />
        <span className="text-green-600/60 text-sm tracking-widest uppercase">
          Verifying access...
        </span>
      </div>
    );
  }

  if (!admin) return null;

  return children;
}
