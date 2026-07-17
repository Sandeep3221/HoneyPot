'use client';

import { useEffect, useState, useMemo } from 'react';
import { getRecentAttacks } from '@/lib/api';
import { socket } from '@/lib/socket';
import { formatDistanceToNow, format } from 'date-fns';
import { Activity, Radio, Globe, Monitor } from 'lucide-react';
import AuthGuard from '@/components/AuthGuard';
import { useAuth } from '@/lib/auth';

// Individual event row — purpose-built for the live feed context.
// Prioritises IP, route, and timestamp with secondary metadata grouped below.
function EventRow({ attack }) {
  const timeAgo = formatDistanceToNow(new Date(attack.timestamp), { addSuffix: true });
  const exactTime = format(new Date(attack.timestamp), 'HH:mm:ss');
  const location = [
    attack.city !== 'Unknown' ? attack.city : null,
    attack.country !== 'Unknown' ? attack.country : null,
  ].filter(Boolean).join(', ') || '—';

  return (
    <div className="group border border-green-900/30 bg-green-950/10 rounded-md px-4 py-3 sm:px-5 sm:py-3.5 transition-colors duration-150 hover:border-green-800/40 hover:bg-green-950/20 animate-fade-up">

      {/* Primary row: method+route, IP, timestamp */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">

        {/* Left: method + route */}
        <div className="flex items-center gap-2 min-w-0">
          <span className="shrink-0 text-[10px] font-medium uppercase tracking-wider bg-green-500/10 text-green-500/80 px-1.5 py-0.5 rounded">
            {attack.method}
          </span>
          <span className="text-green-400 text-sm font-medium truncate">
            {attack.route}
          </span>
        </div>

        {/* Right: timestamp */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-green-600/40 text-xs">{exactTime}</span>
          <span className="text-green-600/30 text-xs hidden sm:inline">·</span>
          <span className="text-green-600/50 text-xs">{timeAgo}</span>
        </div>
      </div>

      {/* Secondary row: IP, location, device — only shown as a subtle line below */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 pt-2 border-t border-green-900/20 text-xs text-green-600/50">

        {/* IP */}
        <span className="text-green-500/70 font-medium">{attack.ip}</span>

        {/* Location */}
        <span className="flex items-center gap-1">
          <Globe className="w-3 h-3" />
          {location}
        </span>

        {/* Device */}
        <span className="flex items-center gap-1">
          <Monitor className="w-3 h-3" />
          {attack.browser}{attack.os !== 'Unknown' ? ` · ${attack.os}` : ''}
        </span>
      </div>
    </div>
  );
}

function LiveFeedContent() {
  const [attacks, setAttacks] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [socketStatus, setSocketStatus] = useState('connecting');
  const { admin, loading } = useAuth();

  useEffect(() => {
    if (loading || !admin) return;

    const fetchRecent = async () => {
      try {
        const data = await getRecentAttacks();
        setAttacks(data);
      } catch (error) {
        console.error('Failed to load recent attacks:', error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchRecent();

    socket.connect();
    socket.on('connect', () => setSocketStatus('connected'));
    socket.on('disconnect', () => setSocketStatus('disconnected'));

    socket.on('new_attack', (attack) => {
      setAttacks((prev) => [attack, ...prev].slice(0, 100));
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('new_attack');
      socket.disconnect();
    };
  }, [loading, admin]);

  // Derived stats from the loaded data — avoids extra API calls
  const eventCount = attacks.length;
  const lastEventTime = useMemo(() => {
    if (attacks.length === 0) return '—';
    return format(new Date(attacks[0].timestamp), 'HH:mm:ss');
  }, [attacks]);

  // Status indicator config
  const status = {
    connected:    { color: 'bg-green-500', label: 'Receiving' },
    connecting:   { color: 'bg-yellow-500', label: 'Connecting' },
    disconnected: { color: 'bg-red-500/80', label: 'Disconnected' },
  }[socketStatus];

  // Loading state
  if (pageLoading || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Activity className="w-10 h-10 text-green-600/40 animate-blink" />
        <span className="text-green-600/60 text-sm tracking-widest uppercase">
          Establishing connection...
        </span>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">

      {/* ── Header ── */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold text-green-400 tracking-wide">
              Live Feed
            </h1>
            <p className="text-green-600/50 text-sm mt-1">
              Real-time intrusion event stream
            </p>
          </div>

          {/* Socket status */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="relative flex h-2 w-2">
              {socketStatus === 'connected' && (
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-40 animate-ping" />
              )}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${status.color}`} />
            </span>
            <span className="text-green-600/50 text-xs uppercase tracking-widest">
              {status.label}
            </span>
          </div>
        </div>

        {/* ── Summary strip ── */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border border-green-900/30 bg-green-950/10 rounded-md px-4 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-green-600/40" />
            <span className="text-green-600/50">Active monitoring</span>
          </div>
          <span className="text-green-900/50 hidden sm:inline">|</span>
          <div>
            <span className="text-green-500/70 font-medium">{eventCount}</span>
            <span className="text-green-600/40 ml-1">events loaded</span>
          </div>
          <span className="text-green-900/50 hidden sm:inline">|</span>
          <div>
            <span className="text-green-600/40">Last event </span>
            <span className="text-green-500/70 font-medium">{lastEventTime}</span>
          </div>
        </div>
      </div>

      {/* ── Event feed ── */}
      <div className="flex flex-col gap-2">
        {attacks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border border-green-900/20 border-dashed rounded-md">
            <Activity className="w-8 h-8 text-green-700/30 mb-3" />
            <span className="text-green-600/30 text-sm">No events captured yet</span>
            <span className="text-green-600/20 text-xs mt-1">Waiting for incoming requests...</span>
          </div>
        ) : (
          attacks.map((attack) => (
            <EventRow key={attack._id || attack.timestamp} attack={attack} />
          ))
        )}
      </div>
    </div>
  );
}

export default function LiveFeed() {
  return (
    <AuthGuard>
      <LiveFeedContent />
    </AuthGuard>
  );
}
