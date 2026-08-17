import { cn } from '../../lib/utils';
import type { RiskLevel } from '../../types';
import { riskLevelLabel, riskColor } from '../../lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: { value: number; label: string };
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ label, value, change, icon, className }: StatCardProps) {
  return (
    <div className={cn('bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] p-4 sm:p-5 text-[#f5f5f0]', className)}>
      <div className="flex items-start justify-between mb-1">
        <span className="text-[11px] font-mono font-bold text-[#9ca3af] uppercase tracking-wider">{label}</span>
        {icon && <span className="text-[#9ca3af]">{icon}</span>}
      </div>
      <div className="text-[24px] sm:text-[28px] font-bebas tracking-wide text-white tabular-nums">{value}</div>
      {change && (
        <div className={cn('flex items-center gap-1 mt-1 text-[11px] font-mono font-bold', change.value > 0 ? 'text-[#22c55e]' : change.value < 0 ? 'text-[#22c55e]' : 'text-[#9ca3af]')}>
          {change.value > 0 ? <TrendingUp size={12} /> : change.value < 0 ? <TrendingDown size={12} /> : <Minus size={12} />}
          {change.value > 0 ? '+' : ''}{change.value}% {change.label}
        </div>
      )}
    </div>
  );
}

interface RiskScoreProps {
  score: number;
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  trend?: number;
  className?: string;
}

export function RiskScore({ score, level, size = 'md', showLabel = true, trend, className }: RiskScoreProps) {
  const color = riskColor(level);
  const sizes = {
    sm: { box: 'w-10 h-10', text: 'text-[16px]', label: 'text-[11px]' },
    md: { box: 'w-14 h-14', text: 'text-[24px]', label: 'text-[12px]' },
    lg: { box: 'w-20 h-20', text: 'text-[36px]', label: 'text-[13px]' }
  };
  const s = sizes[size];

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className={cn('rounded-[var(--radius-lg)] flex items-center justify-center font-bebas tracking-wider font-bold', s.box, s.text)}
        style={{ backgroundColor: color + '1f', color, border: `1.5px solid ${color}50` }}
        aria-label={`Risk score ${score} out of 100`}
      >
        {score}
      </div>
      {showLabel && (
        <div>
          <div className={cn('font-mono font-bold uppercase tracking-wider', s.label)} style={{ color }}>
            {riskLevelLabel(level)}
          </div>
          {trend !== undefined && (
            <div className={cn('flex items-center gap-0.5 text-[11px] font-mono', trend > 0 ? 'text-[#22c55e]' : trend < 0 ? 'text-[#22c55e]' : 'text-[#9ca3af]')}>
              {trend > 0 ? <TrendingUp size={10} /> : trend < 0 ? <TrendingDown size={10} /> : <Minus size={10} />}
              {trend > 0 ? '+' : ''}{trend}% from previous
            </div>
          )}
        </div>
      )}
    </div>
  );
}

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export function Sparkline({ data, width = 80, height = 24, color = '#22c55e', className }: SparklineProps) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={width} height={height} className={className} aria-hidden="true">
      <polyline fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
}
