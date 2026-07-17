import { formatDistanceToNow } from 'date-fns';
import { Globe, Server, Monitor, Clock } from 'lucide-react';

export default function AttackCard({ attack }) {
  const timeAgo = formatDistanceToNow(new Date(attack.timestamp), { addSuffix: true });

  return (
    <div className="border border-green-900/40 bg-green-950/10 rounded-md px-4 py-3.5 transition-colors duration-150 hover:border-green-800/50 hover:bg-green-950/20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-3 gap-x-6">

        {/* Route & Method */}
        <div className="min-w-0">
          <div className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1">
            <Server className="w-3 h-3" />
            Endpoint
          </div>
          <div className="text-green-400 text-sm font-medium truncate">
            <span className="text-green-600 mr-1.5 font-normal">{attack.method}</span>
            {attack.route}
          </div>
        </div>

        {/* IP & Location */}
        <div className="min-w-0">
          <div className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1">
            <Globe className="w-3 h-3" />
            Source
          </div>
          <div className="text-green-400 text-sm font-medium">{attack.ip}</div>
          <div className="text-green-600/60 text-xs mt-0.5 truncate">
            {attack.city !== 'Unknown' ? `${attack.city}, ` : ''}{attack.country}
          </div>
        </div>

        {/* Device */}
        <div className="min-w-0">
          <div className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1">
            <Monitor className="w-3 h-3" />
            Device
          </div>
          <div className="text-green-400 text-sm truncate">{attack.browser}</div>
          <div className="text-green-600/60 text-xs mt-0.5 truncate">{attack.os}</div>
        </div>

        {/* Timestamp */}
        <div className="min-w-0 lg:text-right">
          <div className="text-green-600/50 text-[10px] uppercase tracking-widest mb-1 flex items-center gap-1 lg:justify-end">
            <Clock className="w-3 h-3" />
            Time
          </div>
          <div className="text-green-500/70 text-sm">{timeAgo}</div>
        </div>

      </div>
    </div>
  );
}
