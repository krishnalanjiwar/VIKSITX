import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats, getHighRiskEstablishments, getAlerts, getRiskDistribution } from '../../lib/api';
import type { DashboardStats, Establishment, Alert } from '../../types';
import { StatCard, RiskScore, Sparkline } from '../../components/ui/DataDisplay';
import { Card, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatCardSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/States';
import { timeAgo, riskLevelLabel } from '../../lib/utils';
import { Building2, AlertTriangle, Activity, BarChart3, ArrowRight, Brain, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const fadeIn = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [highRisk, setHighRisk] = useState<Establishment[]>([]);
  const [alertsList, setAlertsList] = useState<Alert[]>([]);
  const [riskDist, setRiskDist] = useState<{ label: string; value: number; color: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  async function loadData() {
    setLoading(true);
    setError(false);
    try {
      const [s, hr, al, rd] = await Promise.all([getDashboardStats(), getHighRiskEstablishments(), getAlerts(), getRiskDistribution()]);
      setStats(s);
      setHighRisk(hr);
      setAlertsList(al);
      setRiskDist(rd);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  if (error) return <ErrorState onRetry={loadData} />;

  const totalRisk = riskDist.reduce((a, b) => a + b.value, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — REAL-TIME SURVEILLANCE
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          COMMAND CENTER
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Live overview of food-safety risk intelligence, citizen complaints, and automated enforcement triage.
        </p>
      </div>

      {/* Stats row */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          {Array.from({ length: 6 }).map((_, i) => <StatCardSkeleton key={i} />)}
        </div>
      ) : stats && (
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          <motion.div variants={fadeIn}><StatCard label="Establishments" value={stats.totalEstablishments.toLocaleString()} icon={<Building2 size={16} />} /></motion.div>
          <motion.div variants={fadeIn}><StatCard label="High Risk" value={stats.highRiskCount} change={{ value: 8, label: 'vs last month' }} icon={<AlertTriangle size={16} />} /></motion.div>
          <motion.div variants={fadeIn}><StatCard label="Inspections" value={stats.inspectionsScheduled} icon={<Activity size={16} />} /></motion.div>
          <motion.div variants={fadeIn}><StatCard label="Active Alerts" value={stats.activeAlerts} change={{ value: 15, label: 'this week' }} icon={<AlertTriangle size={16} />} /></motion.div>
          <motion.div variants={fadeIn}><StatCard label="Signals Ingested" value={stats.signalsProcessed.toLocaleString()} icon={<BarChart3 size={16} />} /></motion.div>
          <motion.div variants={fadeIn}><StatCard label="Compliance Rate" value={`${stats.complianceRate}%`} change={{ value: -2.1, label: 'vs last month' }} icon={<ShieldCheck size={16} />} /></motion.div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* High-risk establishments */}
        <div className="lg:col-span-2">
          <Card padding="sm">
            <div className="flex items-center justify-between p-3 pb-2 border-b border-[#26282c]">
              <CardTitle>HIGHEST RISK ESTABLISHMENTS</CardTitle>
              <Link to="/establishments" className="text-[12px] font-mono font-bold text-[#22c55e] hover:underline flex items-center gap-1">
                VIEW ALL <ArrowRight size={12} />
              </Link>
            </div>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-[#26282c] text-[10px] font-mono font-bold text-[#9ca3af] uppercase tracking-wider">
                    <th className="text-left px-3 py-2.5">Establishment</th>
                    <th className="text-left px-3 py-2.5 hidden sm:table-cell">City</th>
                    <th className="text-right px-3 py-2.5">Score</th>
                    <th className="text-left px-3 py-2.5">Level</th>
                    <th className="text-right px-3 py-2.5 hidden md:table-cell">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26282c]/60">
                  {highRisk.slice(0, 6).map(est => (
                    <tr key={est.id} className="hover:bg-[#18191c]/80 transition-colors">
                      <td className="px-3 py-3">
                        <Link to={`/establishments/${est.id}`} className="font-semibold text-white hover:text-[#22c55e] transition-colors">{est.name}</Link>
                      </td>
                      <td className="px-3 py-3 text-[#9ca3af] font-mono text-[12px] hidden sm:table-cell">{est.city}</td>
                      <td className="px-3 py-3 text-right font-bebas text-[18px] tabular-nums" style={{ color: est.riskLevel === 'critical' ? '#22c55e' : est.riskLevel === 'high' ? '#16a34a' : '#ffb703' }}>
                        {est.riskScore}
                      </td>
                      <td className="px-3 py-3"><Badge variant="risk" level={est.riskLevel} dot>{riskLevelLabel(est.riskLevel)}</Badge></td>
                      <td className="px-3 py-3 hidden md:table-cell text-right"><Sparkline data={est.riskTrend} color={est.riskLevel === 'critical' ? '#22c55e' : est.riskLevel === 'high' ? '#16a34a' : '#ffb703'} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Risk distribution */}
        <Card>
          <CardTitle>RISK DISTRIBUTION</CardTitle>
          <div className="mt-5 space-y-4">
            {riskDist.map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-1.5 font-mono text-[12px]">
                  <span className="font-bold" style={{ color: item.color }}>{item.label}</span>
                  <span className="font-bold text-white tabular-nums">{item.value}</span>
                </div>
                <div className="h-2 bg-[#1e2023] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(item.value / totalRisk) * 100}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
            <div className="pt-3 border-t border-[#26282c] flex items-center justify-between text-[12px] font-mono text-[#9ca3af]">
              <span>Total Monitored</span>
              <span className="font-bold text-white">{totalRisk.toLocaleString()}</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent alerts */}
        <Card>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#26282c]">
            <CardTitle>RECENT CRITICAL ALERTS</CardTitle>
            <Link to="/alerts" className="text-[12px] font-mono font-bold text-[#22c55e] hover:underline flex items-center gap-1">VIEW ALL <ArrowRight size={12} /></Link>
          </div>
          <div className="space-y-3">
            {alertsList.slice(0, 4).map(alert => (
              <div key={alert.id} className="flex items-start gap-3 p-3.5 bg-[#18191c] rounded-[var(--radius-md)] border border-[#26282c]">
                <AlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-[#22c55e]" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[13px] font-bold text-white truncate">{alert.title}</span>
                    <Badge variant="risk" level={alert.severity}>{alert.severity}</Badge>
                  </div>
                  <p className="text-[12px] text-[#9ca3af] font-mono">{alert.establishmentName} · {timeAgo(alert.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Recommendations */}
        <Card>
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#26282c]">
            <Brain size={18} className="text-[#22c55e]" />
            <CardTitle>AI AGENTIC ENFORCEMENT</CardTitle>
          </div>
          <div className="space-y-3">
            {alertsList.filter(a => a.action).slice(0, 3).map(alert => (
              <div key={alert.id} className="p-3.5 bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)]">
                <div className="flex items-center gap-2 mb-2">
                  <RiskScore score={alert.riskScore} level={alert.severity} size="sm" showLabel={false} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-bold text-white truncate">{alert.establishmentName}</div>
                  </div>
                </div>
                <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[var(--radius-sm)] px-3 py-2 mb-2">
                  <div className="text-[10px] font-mono font-bold text-[#22c55e] uppercase tracking-wider mb-0.5">Recommended Enforcement:</div>
                  <div className="text-[13px] text-white font-medium">{alert.action}</div>
                </div>
                <p className="text-[11px] font-mono text-[#6b7280]">ML Confidence 92% · Requires authorized officer sign-off</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
