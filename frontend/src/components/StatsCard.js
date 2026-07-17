export default function StatsCard({ title, value, icon: Icon }) {
  const displayValue = value !== undefined && value !== null ? value : '—';
  const isLoading = value === undefined || value === null;

  return (
    <div className="border border-green-900/50 bg-green-950/20 px-5 py-5 rounded-md transition-all duration-200 hover:border-green-700/50 hover:bg-green-950/30 group">
      <div className="flex items-center justify-between mb-3">
        <span className="text-green-500/50 text-[11px] uppercase tracking-widest font-medium">
          {title}
        </span>
        {Icon && (
          <Icon className="w-4 h-4 text-green-600/40 transition-colors group-hover:text-green-500/60" />
        )}
      </div>
      <div className={`text-2xl sm:text-3xl font-bold tracking-tight ${isLoading ? 'text-green-600/30' : 'text-green-400'}`}>
        {displayValue}
      </div>
    </div>
  );
}
