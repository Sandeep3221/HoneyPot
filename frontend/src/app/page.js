'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getStats, getRecentAttacks } from '@/lib/api';
import AuthGuard from '@/components/AuthGuard';
import { useAuth } from '@/lib/auth';
import StatsCard from '@/components/StatsCard';
import ChartSection from '@/components/ChartSection';
import AttackCard from '@/components/AttackCard';
import { Shield, ShieldAlert, Users, ServerCrash, ArrowRight } from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line,
} from 'recharts';

const CHART_COLORS = ['#22c55e', '#16a34a', '#15803d', '#166534', '#14532d'];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#0a0a0a] border border-green-900/60 px-3 py-1.5 text-green-400 text-xs rounded shadow-lg">
      {label || payload[0].name}: {payload[0].value}
    </div>
  );
}

function HomeContent() {
  const [stats, setStats] = useState(null);
  const [recentAttacks, setRecentAttacks] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const { admin, loading } = useAuth();

  useEffect(() => {
    if (loading || !admin) return;

    let interval;

    const fetchData = async () => {
      try {
        const [statsData, attacksData] = await Promise.all([
          getStats(),
          getRecentAttacks(),
        ]);
        setStats(statsData);
        setRecentAttacks(attacksData.slice(0, 5));
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setPageLoading(false);
      }
    };

    fetchData();
    interval = setInterval(fetchData, 30000);

    return () => clearInterval(interval);
  }, [loading, admin]);

  if (pageLoading || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <ShieldAlert className="w-10 h-10 text-green-600/40 animate-blink" />
        <span className="text-green-600/60 text-sm tracking-widest uppercase">
          Initializing system...
        </span>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">

      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-xl sm:text-2xl font-semibold text-green-400 tracking-wide">
          System Overview
        </h1>
        <p className="text-green-600/50 text-sm mt-1">
          Real-time honeypot threat intelligence
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 stagger-children">
        <StatsCard title="Total Attacks" value={stats?.totalAttacks} icon={ShieldAlert} />
        <StatsCard title="Today" value={stats?.todayAttacks} icon={Shield} />
        <StatsCard title="Unique IPs" value={stats?.uniqueIpCount} icon={Users} />
        <StatsCard title="Top Target" value={stats?.mostAttackedRoute} icon={ServerCrash} />
      </div>

      {/* Analytics — Row 1: Attacks per day + Top routes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
        <ChartSection title="ATTACKS PER DAY — LAST 7 DAYS">
          <LineChart
            data={stats?.chartAttacksPerDay || []}
            margin={{ top: 5, right: 15, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#22c55e" opacity={0.07} />
            <XAxis dataKey="date" stroke="#22c55e" opacity={0.3} tick={{ fill: '#4ade80', fontSize: 11 }} />
            <YAxis stroke="#22c55e" opacity={0.3} tick={{ fill: '#4ade80', fontSize: 11 }} />
            <Tooltip content={<ChartTooltip />} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#22c55e"
              strokeWidth={2}
              dot={{ r: 3, fill: '#050505', stroke: '#22c55e', strokeWidth: 2 }}
              activeDot={{ r: 5, fill: '#22c55e' }}
            />
          </LineChart>
        </ChartSection>

        <ChartSection title="TOP ATTACKED ROUTES">
          <BarChart
            data={stats?.chartRoutes || []}
            layout="vertical"
            margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#22c55e" opacity={0.07} horizontal={false} />
            <XAxis type="number" stroke="#22c55e" opacity={0.3} tick={{ fill: '#4ade80', fontSize: 11 }} />
            <YAxis
              dataKey="name"
              type="category"
              width={90}
              stroke="#22c55e"
              opacity={0.3}
              tick={{ fill: '#4ade80', fontSize: 11 }}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="value" radius={[0, 3, 3, 0]} barSize={18}>
              {stats?.chartRoutes?.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ChartSection>
      </div>

      {/* Analytics — Row 2: Browser + OS distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
        <ChartSection title="BROWSER DISTRIBUTION">
          <PieChart>
            <Pie
              data={stats?.chartBrowsers || []}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {stats?.chartBrowsers?.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ChartSection>

        <ChartSection title="OS DISTRIBUTION">
          <PieChart>
            <Pie
              data={stats?.chartOS || []}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {stats?.chartOS?.map((_, i) => (
                <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ChartSection>
      </div>

      {/* Recent Activity */}
      <div className="mt-6 sm:mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base sm:text-lg font-semibold text-green-400 tracking-wide">
            Recent Activity
          </h2>
          <Link
            href="/live"
            className="flex items-center gap-1.5 text-green-600/60 hover:text-green-400 text-xs sm:text-sm transition-colors"
          >
            View Live Feed
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          {recentAttacks.length === 0 ? (
            <div className="text-center py-12 border border-green-900/30 border-dashed rounded-md text-green-600/40 text-sm">
              No attacks recorded yet.
            </div>
          ) : (
            recentAttacks.map((attack) => (
              <AttackCard key={attack._id} attack={attack} />
            ))
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="mt-6 sm:mt-8 border border-green-900/40 bg-green-950/10 rounded-md px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-40 animate-ping" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
          </span>
          <span className="text-green-500/60 text-sm">
            Honeypot active — monitoring all configured endpoints
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AuthGuard>
      <HomeContent />
    </AuthGuard>
  );
}
