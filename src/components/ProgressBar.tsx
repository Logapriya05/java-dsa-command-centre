import React from 'react';

interface ProgressBarProps {
  value: number;
  colorClass?: string;
  heightClass?: string;
  showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  colorClass = 'bg-blue-600 dark:bg-blue-500',
  heightClass = 'h-2',
  showLabel = false,
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="flex items-center gap-2.5 w-full">
      <div className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800 ${heightClass}`}>
        <div
          className={`${heightClass} rounded-full transition-all duration-300 ${colorClass}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && (
        <span className="min-w-[2.5rem] text-right text-xs font-medium tabular-nums text-slate-600 dark:text-slate-400">
          {clamped}%
        </span>
      )}
    </div>
  );
};
