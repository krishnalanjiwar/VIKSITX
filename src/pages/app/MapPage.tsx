import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { establishments } from '../../data/mock';
import type { Establishment, RiskLevel } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Card, CardTitle } from '../../components/ui/Card';
import { RiskScore } from '../../components/ui/DataDisplay';
import { riskLevelLabel } from '../../lib/utils';
import { MapPin, X, Filter } from 'lucide-react';

const GRID_SIZE = 20;
const mapEstablishments = establishments.map(e => ({
  ...e,
  gridX: Math.floor(((e.longitude - 73) / 4) * GRID_SIZE),
  gridY: Math.floor(((21 - e.latitude) / 5) * GRID_SIZE),
}));

export default function MapPage() {
  const [selected, setSelected] = useState<Establishment | null>(null);
  const [riskFilter, setRiskFilter] = useState<RiskLevel | 'all'>('all');

  const filtered = useMemo(() => {
    if (riskFilter === 'all') return mapEstablishments;
    return mapEstablishments.filter(e => e.riskLevel === riskFilter);
  }, [riskFilter]);

  const riskDotColor = (level: RiskLevel) => ({
    critical: '#22c55e',
    high: '#16a34a',
    medium: '#ffb703',
    low: '#22c55e',
  }[level]);

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — SPATIAL SURVEILLANCE
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          GEOGRAPHIC RISK CLUSTERS
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Spatial distribution of monitored venues, contamination hotspots, and regional inspection priority clusters.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap items-center font-mono text-[11px]">
        <span className="flex items-center gap-1 text-[#9ca3af]"><Filter size={12} /> RISK FILTER:</span>
        {(['all', 'critical', 'high', 'medium', 'low'] as const).map(level => (
          <button
            key={level}
            onClick={() => setRiskFilter(level)}
            className={`px-3 py-1 font-bold rounded-[var(--radius-sm)] border uppercase transition-all cursor-pointer ${
              riskFilter === level
                ? 'bg-white text-black border-white'
                : 'bg-[#18191c] text-[#9ca3af] border-[#26282c] hover:border-[#4b5563] hover:text-white'
            }`}
          >
            {level === 'all' ? 'ALL' : riskLevelLabel(level)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Map Grid */}
        <div className="lg:col-span-2">
          <Card className="!p-0 overflow-hidden border-[#26282c] bg-[#111214]">
            <div className="relative bg-[#0d0e10]" style={{ minHeight: 440 }}>
              {/* Grid background */}
              <svg className="absolute inset-0 w-full h-full" viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`} preserveAspectRatio="xMidYMid meet" aria-label="Map of establishments">
                {/* Grid lines */}
                {Array.from({ length: GRID_SIZE + 1 }).map((_, i) => (
                  <g key={i}>
                    <line x1={i} y1={0} x2={i} y2={GRID_SIZE} stroke="#1e2023" strokeWidth="0.04" />
                    <line x1={0} y1={i} x2={GRID_SIZE} y2={i} stroke="#1e2023" strokeWidth="0.04" />
                  </g>
                ))}
                {/* Region labels */}
                <text x="3" y="3" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">NASHIK</text>
                <text x="10" y="5" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">NAGPUR</text>
                <text x="2" y="8" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">MUMBAI</text>
                <text x="5" y="6" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">PUNE</text>
                <text x="7" y="12" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">KOLHAPUR</text>
                <text x="5" y="15" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">SOLAPUR</text>
                <text x="10" y="8" fontSize="0.45" fill="#4b5563" fontFamily="monospace" fontWeight="bold">AURANGABAD</text>

                {/* Establishment dots */}
                {filtered.map(e => {
                  const cx = Math.max(1, Math.min(GRID_SIZE - 1, e.gridX + 2));
                  const cy = Math.max(1, Math.min(GRID_SIZE - 1, e.gridY + 2));
                  const isSelected = selected?.id === e.id;
                  return (
                    <g key={e.id}>
                      {/* Pulse ring for critical/high */}
                      {(e.riskLevel === 'critical' || e.riskLevel === 'high') && (
                        <circle cx={cx} cy={cy} r="0.9" fill={riskDotColor(e.riskLevel)} opacity="0.2" />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 0.65 : 0.45}
                        fill={riskDotColor(e.riskLevel)}
                        stroke="#0c0d0e"
                        strokeWidth="0.1"
                        className="cursor-pointer transition-all"
                        onClick={() => setSelected(e)}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-[#131416]/90 border border-[#26282c] rounded-[var(--radius-md)] px-3 py-2 flex gap-3 text-[10px] font-mono">
                {(['critical', 'high', 'medium', 'low'] as const).map(level => (
                  <span key={level} className="flex items-center gap-1 text-[#d1d5db]">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: riskDotColor(level) }} />
                    {riskLevelLabel(level).toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Detail Panel */}
        <div>
          {selected ? (
            <Card>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <CardTitle>{selected.name}</CardTitle>
                  <p className="text-[12px] text-[#9ca3af] flex items-center gap-1 mt-1 font-mono"><MapPin size={12} className="text-[#22c55e]" /> {selected.city}</p>
                </div>
                <button onClick={() => setSelected(null)} className="p-1 text-[#9ca3af] hover:text-white cursor-pointer" aria-label="Close"><X size={16} /></button>
              </div>
              <RiskScore score={selected.riskScore} level={selected.riskLevel} size="md" />
              <div className="mt-5 space-y-2.5 text-[12px] font-mono">
                <div className="flex justify-between py-1 border-b border-[#26282c]"><span className="text-[#9ca3af]">TYPE</span><span className="text-white uppercase">{selected.type.replace('-', ' ')}</span></div>
                <div className="flex justify-between py-1 border-b border-[#26282c]"><span className="text-[#9ca3af]">VIOLATIONS</span><span className="text-white font-bold">{selected.violationCount}</span></div>
                <div className="flex justify-between py-1 border-b border-[#26282c]"><span className="text-[#9ca3af]">COMPLAINTS</span><span className="text-white font-bold">{selected.complaintCount}</span></div>
                <div className="flex justify-between py-1"><span className="text-[#9ca3af]">STATUS</span>
                  <Badge status={selected.status === 'active' ? 'success' : 'warning'}>{selected.status.toUpperCase()}</Badge>
                </div>
              </div>
              {selected.aiRecommendation && (
                <div className="mt-5 p-3.5 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[var(--radius-md)] text-[12px] text-white">
                  <div className="font-mono font-bold text-[#22c55e] text-[10px] uppercase tracking-wider mb-1">AI Recommendation</div>
                  {selected.aiRecommendation}
                </div>
              )}
              <Link to={`/establishments/${selected.id}`} className="block mt-5 text-[12px] font-mono font-bold text-[#22c55e] hover:underline uppercase">
                VIEW FULL PROFILE →
              </Link>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-10">
                <MapPin size={28} className="text-[#4b5563] mx-auto mb-3" />
                <p className="text-[13px] font-mono text-[#9ca3af]">SELECT AN ESTABLISHMENT ON THE MAP TO INSPECT DETAILS.</p>
              </div>
            </Card>
          )}

          {/* Summary stats */}
          <Card className="mt-4">
            <CardTitle>REGIONAL CLUSTERS</CardTitle>
            <div className="mt-4 space-y-2.5 text-[12px] font-mono">
              {Object.entries(
                filtered.reduce<Record<string, number>>((acc, e) => { acc[e.city] = (acc[e.city] || 0) + 1; return acc; }, {})
              ).sort((a, b) => b[1] - a[1]).map(([city, count]) => (
                <div key={city} className="flex justify-between py-1 border-b border-[#26282c]/50">
                  <span className="text-[#9ca3af]">{city}</span>
                  <span className="font-bold text-white">{count} venues</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
