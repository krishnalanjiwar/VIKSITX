import { useEffect, useState } from 'react';
import { getComplaints } from '../../lib/api';
import type { Complaint, Severity, ComplaintStatus } from '../../types';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/States';
import { formatDate, severityLabel } from '../../lib/utils';
import { MessageSquare, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ComplaintsPage() {
  const [all, setAll] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState<Severity | 'all'>('all');
  const [status, setStatus] = useState<ComplaintStatus | 'all'>('all');

  async function loadData() {
    setLoading(true);
    setError(false);
    try { setAll(await getComplaints()); } catch { setError(true); } finally { setLoading(false); }
  }

  useEffect(() => { loadData(); }, []);

  if (error) return <ErrorState onRetry={loadData} />;

  let filtered = all;
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(c => c.establishmentName.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
  }
  if (severity !== 'all') filtered = filtered.filter(c => c.severity === severity);
  if (status !== 'all') filtered = filtered.filter(c => c.status === status);

  const statusColor = (s: ComplaintStatus) => s === 'resolved' ? 'success' as const : s === 'investigating' ? 'info' as const : s === 'triaged' ? 'warning' as const : 'neutral' as const;

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — CITIZEN INTAKE STREAM
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          CITIZEN INCIDENT REPORTS
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Incoming public foodborne illness signals, hygiene violations, and automated triage dispatches.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            placeholder="Search complaint details or venue..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 text-[13px] bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] text-[#f5f5f0] placeholder:text-[#6b7280] focus:outline-none focus:border-[#22c55e]"
          />
        </div>
        <select
          value={severity}
          onChange={e => setSeverity(e.target.value as Severity | 'all')}
          className="px-3.5 py-2 text-[12px] font-mono bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] text-[#d1d5db] focus:outline-none focus:border-[#22c55e] cursor-pointer"
        >
          <option value="all">ALL SEVERITIES</option>
          <option value="critical">CRITICAL</option>
          <option value="high">HIGH</option>
          <option value="medium">MEDIUM</option>
          <option value="low">LOW</option>
        </select>
        <select
          value={status}
          onChange={e => setStatus(e.target.value as ComplaintStatus | 'all')}
          className="px-3.5 py-2 text-[12px] font-mono bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] text-[#d1d5db] focus:outline-none focus:border-[#22c55e] cursor-pointer"
        >
          <option value="all">ALL STATUS</option>
          <option value="new">NEW</option>
          <option value="triaged">TRIAGED</option>
          <option value="investigating">INVESTIGATING</option>
          <option value="resolved">RESOLVED</option>
        </select>
      </div>

      {loading ? (
        <TableSkeleton rows={6} cols={4} />
      ) : filtered.length === 0 ? (
        <EmptyState icon={<MessageSquare size={24} />} title="No complaints match" description="Try adjusting your filters or search term." action={{ label: 'Clear filters', onClick: () => { setSearch(''); setSeverity('all'); setStatus('all'); } }} />
      ) : (
        <div className="space-y-3">
          {filtered.map(c => (
            <Card key={c.id} padding="sm" hover className="hover:border-[#22c55e]/50 transition-colors">
              <div className="flex items-start gap-3.5">
                <MessageSquare size={18} className="text-[#22c55e] mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                    <Link to={`/establishments/${c.establishmentId}`} className="font-bold text-[16px] text-white hover:text-[#22c55e] transition-colors">{c.establishmentName}</Link>
                    <Badge variant="risk" level={c.severity}>{severityLabel(c.severity)}</Badge>
                    <Badge status={statusColor(c.status)}>{c.status.toUpperCase()}</Badge>
                    <span className="text-[11px] font-mono text-[#6b7280]">{formatDate(c.date)}</span>
                  </div>
                  <p className="text-[13px] text-[#d1d5db] leading-relaxed mb-2">{c.description}</p>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-[#9ca3af]">
                    <span>CATEGORY: {c.category}</span>
                    <span>·</span>
                    <span>REPORTER: {c.reporterType}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
