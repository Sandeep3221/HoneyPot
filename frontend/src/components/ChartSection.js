'use client';

import { ResponsiveContainer } from 'recharts';

export default function ChartSection({ title, children }) {
  return (
    <div className="border border-green-900/50 bg-green-950/20 p-5 sm:p-6 rounded-md">
      <h3 className="text-green-500/80 text-xs uppercase tracking-widest font-medium mb-5 pb-2.5 border-b border-green-900/40">
        {title}
      </h3>
      <div className="h-56 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
