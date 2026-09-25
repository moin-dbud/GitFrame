import React from 'react';
import { TrendingUp } from 'lucide-react';

interface ProfileCardActivityProps {
  levels?: number[];
}

export const ProfileCardActivity: React.FC<ProfileCardActivityProps> = ({ levels }) => {
  const hasCustomData = Boolean(levels && levels.length > 0);
  const activityLevels = levels ?? [];

  if (!hasCustomData) {
    return (
      <div className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 bg-gradient-to-br from-[#064E3B]/70 via-[#063327]/80 to-[#021F18] border border-emerald-500/20 shadow-[0_10px_25px_rgba(0,0,0,0.4)] flex flex-col justify-between overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span className="text-xs sm:text-sm font-bold text-white tracking-tight">Recent Activity</span>
        </div>
        <div className="flex min-h-[80px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#0C1A17]/60 text-center text-[11px] text-[#8E95A5] font-mono">
          Recent activity unavailable
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 bg-gradient-to-br from-[#064E3B]/70 via-[#063327]/80 to-[#021F18] border border-emerald-500/20 shadow-[0_10px_25px_rgba(0,0,0,0.4)] flex flex-col justify-between overflow-hidden">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp className="w-4 h-4 text-emerald-400" />
        <span className="text-xs sm:text-sm font-bold text-white tracking-tight">Recent Activity</span>
      </div>

      <div className="flex items-end gap-[3px] sm:gap-1 h-8 pt-2">
        {activityLevels.map((height, i) => (
          <div
            key={i}
            style={{ height: `${Math.max(2, height)}px` }}
            className={`flex-1 rounded-full transition-all duration-300 ${
              i === activityLevels.length - 1
                ? 'bg-[#10B981] shadow-[0_0_8px_#10B981] min-w-[4px]'
                : i > activityLevels.length - 6
                ? 'bg-emerald-400/90'
                : 'bg-emerald-500/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
