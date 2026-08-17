import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEstablishmentById, getInspections, getComplaints, getLabResults } from '../../lib/api';
import type { Establishment, Inspection, Complaint, LabResult } from '../../types';
import { Card, CardTitle } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { RiskScore, Sparkline } from '../../components/ui/DataDisplay';
import { ErrorState } from '../../components/ui/States';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatDate, severityLabel } from '../../lib/utils';
import { ArrowLeft, MapPin, Phone, User, AlertTriangle, FlaskConical, MessageSquare, Brain, Calendar, CheckCircle, XCircle, Clock, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EstablishmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [est, setEst] = useState<Establishment | null>(null);
  const [inspectionList, setInspectionList] = useState<Inspection[]>([]);
  const [complaintList, setComplaintList] = useState<Complaint[]>([]);
  const [labList, setLabList] = useState<LabResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'inspections' | 'complaints' | 'lab'>('overview');

  async function loadData() {
    if (!id) return;
    setLoading(true);
    setError(false);
    try {
      const [e, ins, cmps, labs] = await Promise.all([
        getEstablishmentById(id),
        getInspections(id),
        getComplaints(id),
        getLabResults(id),
      ]);
      if (!e) { setError(true); return; }
      setEst(e);
      setInspectionList(ins);
      setComplaintList(cmps);
      setLabList(labs);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadData(); }, [id]);

  if (error) return <ErrorState title="Establishment not found" description="We couldn't find this establishment. It may have been removed." onRetry={loadData} />;

  if (loading || !est) {
    return (
      <div className="space-y-4 max-w-7xl mx-auto">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-60 w-full" />
      </div>
    );
  }

  const trend = est.riskTrend.length >= 2 ? Math.round(((est.riskTrend.at(-1)! - est.riskTrend.at(-2)!) / est.riskTrend.at(-2)!) * 100) : 0;

  const tabs = [
    { key: 'overview' as const, label: 'OVERVIEW' },
    { key: 'inspections' as const, label: `AUDITS (${inspectionList.length})` },
    { key: 'complaints' as const, label: `CITIZEN COMPLAINTS (${complaintList.length})` },
    { key: 'lab' as const, label: `LAB RESULTS (${labList.length})` },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }} className="space-y-6 max-w-7xl mx-auto">
      {/* Back + Header */}
      <Link to="/establishments" className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#9ca3af] hover:text-[#22c55e] transition-colors uppercase">
        <ArrowLeft size={14} /> Back to Directory
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 p-6 bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)]">
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="font-bebas text-[32px] sm:text-[42px] tracking-wide text-white leading-none">{est.name}</h1>
            <Badge status={est.status === 'active' ? 'success' : est.status === 'under-review' ? 'warning' : 'error'} dot>
              {est.status === 'under-review' ? 'Under Review' : est.status.toUpperCase()}
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#9ca3af]">
            <span className="flex items-center gap-1"><MapPin size={13} className="text-[#22c55e]" /> {est.address}, {est.city}</span>
            <span className="flex items-center gap-1"><User size={13} /> {est.owner}</span>
            <span className="flex items-center gap-1"><Phone size={13} /> {est.phone}</span>
          </div>
          <div className="flex items-center gap-3 mt-3 text-[11px] font-mono text-[#6b7280]">
            <span className="uppercase">{est.type.replace('-', ' ')}</span>
            <span>·</span>
            <span>LIC: {est.licenseNumber}</span>
            <span>·</span>
            <Badge status={est.licenseStatus === 'valid' ? 'success' : est.licenseStatus === 'expiring' ? 'warning' : 'error'}>
              {est.licenseStatus.toUpperCase()}
            </Badge>
          </div>
        </div>
        <RiskScore score={est.riskScore} level={est.riskLevel} size="lg" trend={trend} />
      </div>

      {/* Tabs */}
      <div className="border-b border-[#26282c] flex gap-2 overflow-x-auto" role="tablist">
        {tabs.map(tab => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-[12px] font-mono font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.key
                ? 'border-[#22c55e] text-[#22c55e] bg-[#22c55e]/5'
                : 'border-transparent text-[#9ca3af] hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            {/* Quick stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Violations', value: est.violationCount, icon: <AlertTriangle size={14} />, color: 'text-[#22c55e]' },
                { label: 'Complaints', value: est.complaintCount, icon: <MessageSquare size={14} />, color: 'text-[#ffb703]' },
                { label: 'Last Audit', value: formatDate(est.lastInspection), icon: <Calendar size={14} />, color: 'text-white' },
                { label: 'Risk Trend', value: <Sparkline data={est.riskTrend} width={60} height={20} color={est.riskLevel === 'critical' ? '#22c55e' : '#22c55e'} />, icon: null, color: '' },
              ].map((s, i) => (
                <Card key={i} padding="sm">
                  <div className="text-[10px] font-mono font-bold text-[#9ca3af] uppercase tracking-wider mb-1 flex items-center gap-1">{s.icon}{s.label}</div>
                  <div className={`font-bebas text-[24px] ${s.color}`}>{s.value}</div>
                </Card>
              ))}
            </div>

            {/* AI recommendation */}
            {est.aiRecommendation && (
              <Card className="border-[#22c55e]/40 bg-[#18191c]">
                <div className="flex items-center gap-2 mb-3">
                  <Brain size={18} className="text-[#22c55e]" />
                  <CardTitle>AI-ASSISTED ENFORCEMENT RECOMMENDATION</CardTitle>
                </div>
                <div className="bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[var(--radius-md)] p-4 mb-3">
                  <p className="text-[15px] font-medium text-white">{est.aiRecommendation}</p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-mono text-[#9ca3af]">
                  <span className="flex items-center gap-1"><Shield size={11} className="text-[#22c55e]" /> Requires authorized officer approval</span>
                  <span>Based on signal velocity & violation severity</span>
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-5">
            <Card>
              <CardTitle>RISK FACTOR WEIGHTS</CardTitle>
              <div className="mt-4 space-y-3 font-mono text-[11px]">
                {[
                  { label: 'Complaint Velocity', pct: Math.min(est.complaintCount * 12, 100) },
                  { label: 'Violation Severity', pct: Math.min(est.violationCount * 15, 100) },
                  { label: 'Audit Recency', pct: est.riskScore > 60 ? 75 : 30 },
                  { label: 'License Compliance', pct: est.licenseStatus === 'expired' ? 100 : est.licenseStatus === 'expiring' ? 60 : 10 },
                ].map(factor => (
                  <div key={factor.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-[#9ca3af]">{factor.label}</span>
                      <span className="text-white font-bold">{factor.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-[#1e2023] rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-[#22c55e]" style={{ width: `${factor.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardTitle>REGISTRATION DATA</CardTitle>
              <dl className="mt-4 space-y-2.5 text-[12px] font-mono">
                {[
                  ['License Expiry', formatDate(est.licenseExpiry)],
                  ['Jurisdiction Zone', est.region],
                  ['Next Scheduled Audit', est.nextInspection ? formatDate(est.nextInspection) : 'Not scheduled'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1 border-b border-[#26282c]/50">
                    <dt className="text-[#9ca3af]">{k}</dt>
                    <dd className="font-bold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'inspections' && (
        <div className="space-y-4">
          {inspectionList.length === 0 ? (
            <Card><p className="text-[13px] text-[#9ca3af] text-center py-8">No inspection records available for this establishment.</p></Card>
          ) : (
            inspectionList.map(insp => (
              <Card key={insp.id}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3 pb-2 border-b border-[#26282c]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bebas text-[20px] text-white">{formatDate(insp.date)}</span>
                      <Badge variant="risk" level={insp.outcome === 'critical-violation' ? 'critical' : insp.outcome === 'violation' ? 'high' : insp.outcome === 'conditional' ? 'medium' : 'low'}>
                        {insp.outcome.replace('-', ' ')}
                      </Badge>
                    </div>
                    <p className="text-[12px] font-mono text-[#9ca3af]">Auditor: {insp.inspector} · Score: {insp.score}/100</p>
                  </div>
                  {insp.followUpDate && (
                    <div className="flex items-center gap-1 text-[11px] font-mono text-[#ffb703]">
                      <Clock size={12} /> Follow-up Required: {formatDate(insp.followUpDate)}
                    </div>
                  )}
                </div>
                {insp.violations.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {insp.violations.map(v => (
                      <div key={v.id} className="flex items-start gap-2.5 p-2.5 bg-[#18191c] rounded-[var(--radius-md)] border border-[#26282c] text-[12px]">
                        {v.corrected ? <CheckCircle size={14} className="text-[#22c55e] mt-0.5 flex-shrink-0" /> : <XCircle size={14} className="text-[#22c55e] mt-0.5 flex-shrink-0" />}
                        <div>
                          <span className="font-mono font-bold text-[#22c55e]">{v.code}</span>
                          <span className="text-[#d1d5db]"> — {v.description}</span>
                          <span className="text-[#6b7280]"> ({v.category})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <p className="text-[12px] font-editorial italic text-[#9ca3af]">{insp.notes}</p>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === 'complaints' && (
        <div className="space-y-3">
          {complaintList.length === 0 ? (
            <Card><p className="text-[13px] text-[#9ca3af] text-center py-8">No complaints filed against this establishment.</p></Card>
          ) : (
            complaintList.map(c => (
              <Card key={c.id} padding="sm">
                <div className="flex items-start gap-3">
                  <MessageSquare size={16} className="text-[#22c55e] mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <Badge variant="risk" level={c.severity}>{severityLabel(c.severity)}</Badge>
                      <Badge status="neutral">{c.category}</Badge>
                      <span className="text-[11px] font-mono text-[#6b7280]">{formatDate(c.date)}</span>
                    </div>
                    <p className="text-[13px] text-white leading-relaxed">{c.description}</p>
                    <p className="text-[11px] font-mono text-[#9ca3af] mt-2">Reported by: {c.reporterType} · Status: {c.status.toUpperCase()}</p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === 'lab' && (
        <div className="space-y-3">
          {labList.length === 0 ? (
            <Card><p className="text-[13px] text-[#9ca3af] text-center py-8">No laboratory test results recorded.</p></Card>
          ) : (
            labList.map(lab => (
              <Card key={lab.id} padding="sm">
                <div className="flex items-center gap-2 mb-2">
                  <FlaskConical size={16} className={lab.result === 'fail' ? 'text-[#22c55e]' : 'text-[#22c55e]'} />
                  <span className="font-bebas text-[20px] text-white">{lab.testType}</span>
                  <Badge variant="risk" level={lab.result === 'fail' ? 'critical' : 'low'}>
                    {lab.result.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-[13px] text-white mb-2">{lab.findings}</p>
                <p className="text-[11px] font-mono text-[#9ca3af]">Sample: {lab.sample} · Lab: {lab.lab} · {formatDate(lab.date)}</p>
              </Card>
            ))
          )}
        </div>
      )}
    </motion.div>
  );
}
