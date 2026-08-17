import { useEffect, useState } from 'react';
import { getAlerts } from '../../lib/api';
import type { Alert, Severity } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { ErrorState } from '../../components/ui/States';
import { timeAgo, severityLabel } from '../../lib/utils';
import { AlertTriangle, Brain, ChevronDown, ChevronUp, Shield, CheckCircle, XCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AlertsPage() {
  const [alertsList, setAlertsList] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState<Severity | 'all'>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  async function loadData() {
    setLoading(true);
    setError(false);
    try {
      setAlertsList(await getAlerts());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  if (error) return <ErrorState onRetry={loadData} />;

  const filtered = filter === 'all' ? alertsList : alertsList.filter(a => a.severity === filter);

  const statusIcon = (status: string) => {
    if (status === 'resolved') return <CheckCircle size={14} className="text-[#22c55e]" />;
    if (status === 'dismissed') return <XCircle size={14} className="text-[#9ca3af]" />;
    if (status === 'assigned') return <Clock size={14} className="text-[#ffb703]" />;
    return <AlertTriangle size={14} className="text-[#22c55e]" />;
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — AUTOMATED SURVEILLANCE
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          ALERTS & AGENTIC ACTIONS
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          ML risk spike triggers, chemical anomaly flags, and explainable audit reasoning.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap font-mono text-[11px]">
        {(['all', 'critical', 'high', 'medium', 'low'] as const).map(level => (
          <button
            key={level}
            onClick={() => setFilter(level)}
            className={`px-3.5 py-1.5 font-bold uppercase tracking-wider rounded-[var(--radius-sm)] border transition-all cursor-pointer ${
              filter === level
                ? 'bg-white text-black border-white'
                : 'bg-[#18191c] text-[#9ca3af] border-[#26282c] hover:border-[#4b5563] hover:text-white'
            }`}
          >
            {level === 'all' ? 'ALL' : severityLabel(level)} {level !== 'all' && `(${alertsList.filter(a => a.severity === level).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <TableSkeleton rows={5} cols={4} />
      ) : (
        <div className="space-y-3">
          {filtered.map(alert => (
            <Card key={alert.id} padding="sm" className="overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === alert.id ? null : alert.id)}
                className="w-full text-left cursor-pointer"
                aria-expanded={expanded === alert.id}
              >
                <div className="flex items-start gap-3.5 p-1">
                  <AlertTriangle size={18} className="mt-1 flex-shrink-0 text-[#22c55e]" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-[15px] font-bold text-white">{alert.title}</span>
                      <Badge variant="risk" level={alert.severity} dot>{severityLabel(alert.severity)}</Badge>
                      <span className="flex items-center gap-1 text-[11px] font-mono text-[#9ca3af]">{statusIcon(alert.status)} {alert.status.toUpperCase()}</span>
                    </div>
                    <p className="text-[12px] font-mono text-[#9ca3af]">{alert.establishmentName} · Risk {alert.riskScore}/100 · {timeAgo(alert.timestamp)}</p>
                  </div>
                  {expanded === alert.id ? <ChevronUp size={18} className="text-[#9ca3af] mt-1" /> : <ChevronDown size={18} className="text-[#9ca3af] mt-1" />}
                </div>
              </button>

              <AnimatePresence>
                {expanded === alert.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-1 pt-4 pb-1 space-y-3 border-t border-[#26282c] mt-3">
                      <p className="text-[14px] text-[#f5f5f0] leading-relaxed">{alert.description}</p>

                      <div className="bg-[#18191c] rounded-[var(--radius-md)] p-4 border border-[#26282c] text-[13px]">
                        <div className="font-mono font-bold text-[#ffb703] uppercase tracking-wider mb-1 flex items-center gap-1.5 text-[11px]">
                          <Brain size={14} /> Explainable ML Reasoning:
                        </div>
                        <p className="text-[#cbd5e1] leading-relaxed">{alert.reasoning}</p>
                      </div>

                      <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[var(--radius-md)] p-4">
                        <div className="text-[11px] font-mono font-bold text-[#22c55e] uppercase tracking-wider mb-1">Recommended Enforcement:</div>
                        <p className="text-[14px] text-white font-medium">{alert.action}</p>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#6b7280]">
                        <Shield size={12} className="text-[#22c55e]" /> AI-Assisted Recommendation · Requires human review and authorization
                      </div>

                      {alert.status === 'new' && (
                        <div className="flex gap-3 pt-2">
                          <Button size="sm" className="bg-[#22c55e] hover:bg-[#16a34a] text-white">Approve Action</Button>
                          <Button variant="secondary" size="sm">Modify</Button>
                          <Button variant="ghost" size="sm">Dismiss</Button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
