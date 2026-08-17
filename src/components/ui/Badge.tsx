import type { RiskLevel, Severity } from '../../types';
import { cn } from '../../lib/utils';

const riskStyles: Record<RiskLevel, string> = {
  critical: 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40',
  high: 'bg-[#16a34a]/15 text-[#16a34a] border border-[#16a34a]/40',
  medium: 'bg-[#ffb703]/15 text-[#ffb703] border border-[#ffb703]/40',
  low: 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40',
};

const statusStyles: Record<string, string> = {
  success: 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40',
  warning: 'bg-[#ffb703]/15 text-[#ffb703] border border-[#ffb703]/40',
  error: 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40',
  info: 'bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/40',
  neutral: 'bg-[#18191c] text-[#9ca3af] border border-[#26282c]',
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'risk' | 'status';
  level?: RiskLevel | Severity;
  status?: keyof typeof statusStyles;
  className?: string;
  dot?: boolean;
}

export function Badge({ children, variant = 'status', level, status = 'neutral', className, dot }: BadgeProps) {
  const style = variant === 'risk' && level ? riskStyles[level] : statusStyles[status];
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[var(--radius-sm)] text-[11px] font-mono font-bold uppercase tracking-wider leading-tight whitespace-nowrap', style, className)}>
      {dot && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: 'currentColor' }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
