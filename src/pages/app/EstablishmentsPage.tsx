import { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getEstablishments } from '../../lib/api';
import type { Establishment, RiskLevel, EstablishmentType, EstablishmentStatus } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Sparkline } from '../../components/ui/DataDisplay';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { EmptyState, ErrorState } from '../../components/ui/States';
import { formatDate, riskLevelLabel, cn } from '../../lib/utils';
import { Search, X, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Building2 } from 'lucide-react';

const riskOptions: { value: RiskLevel | 'all'; label: string }[] = [
  { value: 'all', label: 'All Risk Levels' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const typeOptions: { value: EstablishmentType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'cafe', label: 'Café' },
  { value: 'food-processing', label: 'Food Processing' },
  { value: 'catering', label: 'Catering' },
  { value: 'street-food', label: 'Street Food' },
  { value: 'market', label: 'Market' },
  { value: 'grocery', label: 'Grocery' },
];

const statusOptions: { value: EstablishmentStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'under-review', label: 'Under Review' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'closed', label: 'Closed' },
];

export default function EstablishmentsPage() {
  const [all, setAll] = useState<Establishment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<EstablishmentType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<EstablishmentStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<keyof Establishment>('riskScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const perPage = 10;

  async function loadData() {
    setLoading(true);
    setError(false);
    try {
      const res = await getEstablishments({}, 1, 100);
      setAll(res.data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, []);

  const filtered = useMemo(() => {
    let result = [...all];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(e => e.name.toLowerCase().includes(q) || e.city.toLowerCase().includes(q));
    }
    if (riskFilter !== 'all') result = result.filter(e => e.riskLevel === riskFilter);
    if (typeFilter !== 'all') result = result.filter(e => e.type === typeFilter);
    if (statusFilter !== 'all') result = result.filter(e => e.status === statusFilter);

    result.sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      const order = sortOrder === 'desc' ? -1 : 1;
      if (typeof aVal === 'number' && typeof bVal === 'number') return (aVal - bVal) * order;
      return String(aVal).localeCompare(String(bVal)) * order;
    });
    return result;
  }, [all, search, riskFilter, typeFilter, statusFilter, sortBy, sortOrder]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  useEffect(() => { setPage(1); }, [search, riskFilter, typeFilter, statusFilter]);

  function toggleSort(field: keyof Establishment) {
    if (sortBy === field) setSortOrder(o => o === 'asc' ? 'desc' : 'asc');
    else { setSortBy(field); setSortOrder('desc'); }
  }

  const hasFilters = riskFilter !== 'all' || typeFilter !== 'all' || statusFilter !== 'all' || search !== '';

  function clearFilters() {
    setSearch('');
    setRiskFilter('all');
    setTypeFilter('all');
    setStatusFilter('all');
  }

  if (error) return <ErrorState onRetry={loadData} />;

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — DIRECTORY & REGISTRY
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          ESTABLISHMENT INTELLIGENCE
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Comprehensive directory of licensed food businesses, risk trajectories, and regulatory enforcement flags.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            placeholder="Search by name, city, or license..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 text-[13px] bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] text-[#f5f5f0] placeholder:text-[#6b7280] focus:outline-none focus:border-[#22c55e]"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <FilterSelect value={riskFilter} onChange={v => setRiskFilter(v as RiskLevel | 'all')} options={riskOptions} />
          <FilterSelect value={typeFilter} onChange={v => setTypeFilter(v as EstablishmentType | 'all')} options={typeOptions} />
          <FilterSelect value={statusFilter} onChange={v => setStatusFilter(v as EstablishmentStatus | 'all')} options={statusOptions} />
        </div>
      </div>

      {/* Active filter chips */}
      {hasFilters && (
        <div className="flex items-center gap-2 flex-wrap font-mono text-[11px]">
          <span className="text-[#9ca3af]">FILTERS:</span>
          {search && <Chip label={`"${search}"`} onRemove={() => setSearch('')} />}
          {riskFilter !== 'all' && <Chip label={riskLevelLabel(riskFilter)} onRemove={() => setRiskFilter('all')} />}
          {typeFilter !== 'all' && <Chip label={typeFilter} onRemove={() => setTypeFilter('all')} />}
          {statusFilter !== 'all' && <Chip label={statusFilter} onRemove={() => setStatusFilter('all')} />}
          <button onClick={clearFilters} className="text-[#22c55e] hover:underline cursor-pointer">RESET ALL</button>
        </div>
      )}

      {/* Table */}
      <div className="bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] overflow-hidden">
        {loading ? (
          <TableSkeleton rows={8} cols={6} />
        ) : paginated.length === 0 ? (
          <EmptyState
            icon={<Building2 size={24} />}
            title="No establishments found"
            description={hasFilters ? 'No establishments match your current filters.' : 'No establishment data available yet.'}
            action={hasFilters ? { label: 'Clear Filters', onClick: clearFilters } : undefined}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-[#26282c] bg-[#18191c] text-[10px] font-mono font-bold text-[#9ca3af] uppercase tracking-wider">
                    <SortHeader label="Establishment" field="name" current={sortBy} order={sortOrder} onSort={toggleSort} />
                    <th className="text-left px-3.5 py-3 font-bold hidden md:table-cell">Type</th>
                    <SortHeader label="City" field="city" current={sortBy} order={sortOrder} onSort={toggleSort} className="hidden sm:table-cell" />
                    <SortHeader label="Risk Score" field="riskScore" current={sortBy} order={sortOrder} onSort={toggleSort} className="text-right" />
                    <th className="text-left px-3.5 py-3 font-bold">Level</th>
                    <th className="text-left px-3.5 py-3 font-bold hidden lg:table-cell">Last Audit</th>
                    <SortHeader label="Violations" field="violationCount" current={sortBy} order={sortOrder} onSort={toggleSort} className="text-right hidden md:table-cell" />
                    <th className="text-right px-3.5 py-3 font-bold hidden lg:table-cell">Trend</th>
                    <th className="text-left px-3.5 py-3 font-bold hidden xl:table-cell">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#26282c]/60">
                  {paginated.map(est => (
                    <tr key={est.id} className="hover:bg-[#18191c]/80 transition-colors">
                      <td className="px-3.5 py-3.5">
                        <Link to={`/establishments/${est.id}`} className="font-bold text-white hover:text-[#22c55e] transition-colors">{est.name}</Link>
                        <div className="text-[11px] text-[#6b7280] font-mono sm:hidden">{est.city}</div>
                      </td>
                      <td className="px-3.5 py-3.5 text-[#9ca3af] font-mono text-[11px] uppercase hidden md:table-cell">{est.type.replace('-', ' ')}</td>
                      <td className="px-3.5 py-3.5 text-[#9ca3af] font-mono text-[12px] hidden sm:table-cell">{est.city}</td>
                      <td className="px-3.5 py-3.5 text-right font-bebas text-[18px] tabular-nums" style={{ color: est.riskLevel === 'critical' ? '#22c55e' : est.riskLevel === 'high' ? '#16a34a' : '#22c55e' }}>
                        {est.riskScore}
                      </td>
                      <td className="px-3.5 py-3.5"><Badge variant="risk" level={est.riskLevel} dot>{riskLevelLabel(est.riskLevel)}</Badge></td>
                      <td className="px-3.5 py-3.5 text-[#9ca3af] font-mono text-[12px] hidden lg:table-cell">{formatDate(est.lastInspection)}</td>
                      <td className="px-3.5 py-3.5 text-right text-white font-mono tabular-nums hidden md:table-cell">{est.violationCount}</td>
                      <td className="px-3.5 py-3.5 hidden lg:table-cell text-right"><Sparkline data={est.riskTrend} color={est.riskLevel === 'critical' ? '#22c55e' : est.riskLevel === 'high' ? '#16a34a' : '#22c55e'} /></td>
                      <td className="px-3.5 py-3.5 hidden xl:table-cell">
                        <Badge status={est.status === 'active' ? 'success' : est.status === 'under-review' ? 'warning' : 'error'} dot>
                          {est.status === 'under-review' ? 'Under Review' : est.status.toUpperCase()}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-[#26282c] bg-[#18191c]/50 font-mono text-[12px]">
              <span className="text-[#9ca3af]">
                {filtered.length} RESULT{filtered.length !== 1 ? 'S' : ''} · PAGE {page} OF {totalPages}
              </span>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} aria-label="Previous page">
                  <ChevronLeft size={16} />
                </Button>
                {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                  const p = i + 1;
                  return (
                    <Button key={p} variant={p === page ? 'primary' : 'ghost'} size="icon" onClick={() => setPage(p)}>
                      {p}
                    </Button>
                  );
                })}
                <Button variant="ghost" size="icon" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} aria-label="Next page">
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FilterSelect({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      className="px-3 py-2 text-[12px] font-mono bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] text-[#d1d5db] focus:outline-none focus:border-[#22c55e] cursor-pointer"
    >
      {options.map(o => <option key={o.value} value={o.value} className="bg-[#18191c] text-white">{o.label}</option>)}
    </select>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40 rounded-[var(--radius-sm)] text-[10px] font-mono font-bold uppercase">
      {label}
      <button onClick={onRemove} className="hover:text-white cursor-pointer" aria-label={`Remove filter ${label}`}><X size={10} /></button>
    </span>
  );
}

function SortHeader({ label, field, current, order, onSort, className }: { label: string; field: keyof Establishment; current: keyof Establishment; order: 'asc' | 'desc'; onSort: (f: keyof Establishment) => void; className?: string }) {
  const active = current === field;
  return (
    <th className={cn('px-3.5 py-3 font-bold', className)}>
      <button onClick={() => onSort(field)} className="inline-flex items-center gap-1 cursor-pointer hover:text-white">
        {label}
        {active ? (
          order === 'asc' ? <ArrowUp size={10} className="text-[#22c55e]" /> : <ArrowDown size={10} className="text-[#22c55e]" />
        ) : (
          <ArrowUpDown size={10} className="text-[#4b5563]" />
        )}
      </button>
    </th>
  );
}
