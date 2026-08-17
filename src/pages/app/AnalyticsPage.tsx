import { useEffect, useState } from 'react';
import { getRiskDistribution, getRiskTrend, getComplaintTrend, getViolationCategories } from '../../lib/api';
import type { TrendPoint } from '../../types';
import { Card, CardTitle, CardDescription } from '../../components/ui/Card';
import { CardSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/States';

export default function AnalyticsPage() {
  const [riskDist, setRiskDist] = useState<{ label: string; value: number; color: string }[]>([]);
  const [riskTrendData, setRiskTrendData] = useState<TrendPoint[]>([]);
  const [complaintData, setComplaintData] = useState<TrendPoint[]>([]);
  const [violationCats, setViolationCats] = useState<{ label: string; value: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadData() {
    setLoading(true);
    setError(false);
    try {
      const [rd, rt, ct, vc] = await Promise.all([getRiskDistribution(), getRiskTrend(), getComplaintTrend(), getViolationCategories()]);
      setRiskDist(rd);
      setRiskTrendData(rt);
      setComplaintData(ct);
      setViolationCats(vc);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  if (error) return <ErrorState onRetry={loadData} />;

  if (loading) return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div><h1 className="font-bebas text-[36px] text-white">ANALYTICS</h1></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}</div>
    </div>
  );

  const maxViolation = Math.max(...violationCats.map(v => v.value));
  const totalRisk = riskDist.reduce((a, b) => a + b.value, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — TRENDS & AGGREGATE PATTERNS
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          INTELLIGENCE ANALYTICS
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Spatiotemporal risk trajectories, violation breakdowns, and complaint volume metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Risk Distribution */}
        <Card>
          <CardTitle>RISK DISTRIBUTION</CardTitle>
          <CardDescription>Current risk level breakdown of all monitored establishments</CardDescription>
          <div className="mt-6 flex items-end gap-4 h-44">
            {riskDist.map(item => (
              <div key={item.label} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[12px] font-bebas text-white">{item.value}</span>
                <div className="w-full bg-[#18191c] rounded-t-[var(--radius-sm)] overflow-hidden relative" style={{ height: `${(item.value / Math.max(...riskDist.map(d => d.value))) * 100}%`, minHeight: 12 }}>
                  <div className="absolute inset-0 rounded-t-[var(--radius-sm)]" style={{ backgroundColor: item.color, opacity: 0.85 }} />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase text-[#9ca3af]">{item.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#26282c] text-[12px] font-mono text-[#9ca3af] text-center">
            Total: {totalRisk.toLocaleString()} establishments
          </div>
        </Card>

        {/* Risk Trend */}
        <Card>
          <CardTitle>HIGH-RISK TRAJECTORY</CardTitle>
          <CardDescription>Number of establishments flagged as high risk over 90 days</CardDescription>
          <div className="mt-4">
            <SVGLineChart data={riskTrendData} color="#22c55e" height={160} />
          </div>
        </Card>

        {/* Complaint Trend */}
        <Card>
          <CardTitle>COMPLAINT VELOCITY</CardTitle>
          <CardDescription>Weekly citizen complaint submissions over 90 days</CardDescription>
          <div className="mt-4">
            <SVGLineChart data={complaintData} color="#ffb703" height={160} />
          </div>
        </Card>

        {/* Violation Categories */}
        <Card>
          <CardTitle>TOP VIOLATION TYPES</CardTitle>
          <CardDescription>Most frequently cited regulatory infractions in audits</CardDescription>
          <div className="mt-5 space-y-3 font-mono text-[11px]">
            {violationCats.map(cat => (
              <div key={cat.label}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[#f5f5f0] font-semibold">{cat.label}</span>
                  <span className="text-[#22c55e] font-bold tabular-nums">{cat.value}</span>
                </div>
                <div className="h-2 bg-[#1e2023] rounded-full overflow-hidden">
                  <div className="h-full bg-[#22c55e] rounded-full transition-all duration-500" style={{ width: `${(cat.value / maxViolation) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function SVGLineChart({ data, color, height = 140 }: { data: TrendPoint[]; color: string; height?: number }) {
  if (data.length < 2) return null;
  const values = data.map(d => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 400;
  const pad = 6;

  const points = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / range) * (height - pad * 2);
    return { x, y };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const areaD = `${pathD} L${points.at(-1)!.x},${height} L${points[0].x},${height} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="w-full" style={{ height }} aria-hidden="true">
      <defs>
        <linearGradient id={`grad-${color.replace(/[^a-z0-9]/gi, '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#grad-${color.replace(/[^a-z0-9]/gi, '')})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#0c0d0e" stroke={color} strokeWidth="2" />
      ))}
      <text x={points[0].x} y={height - 2} fontSize="9" fontFamily="monospace" fill="#9ca3af" textAnchor="start">{data[0].date.slice(5)}</text>
      <text x={points.at(-1)!.x} y={height - 2} fontSize="9" fontFamily="monospace" fill="#9ca3af" textAnchor="end">{data.at(-1)!.date.slice(5)}</text>
    </svg>
  );
}
