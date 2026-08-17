import { useState } from 'react';
import { Card, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { useToast, ToastContainer } from '../../components/ui/Toast';
import { Shield, Bell, Key, Users, Database, Sliders, CheckCircle2, History } from 'lucide-react';

export default function SettingsPage() {
  const { toasts, addToast, removeToast } = useToast();
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'risk-thresholds' | 'sources' | 'security' | 'audit'>('profile');

  // Profile Form State
  const [name, setName] = useState('Dr. Anil Kumar');
  const [email, setEmail] = useState('anil.kumar@fda.gov.in');
  const [role, setRole] = useState('Regional Chief Inspector');
  const [org, setOrg] = useState('FDA Maharashtra Division');
  const [phone, setPhone] = useState('+91 98200 12345');

  // Risk Thresholds State
  const [criticalThreshold, setCriticalThreshold] = useState('80');
  const [highThreshold, setHighThreshold] = useState('60');
  const [mediumThreshold, setMediumThreshold] = useState('35');
  const [autoEscalateDays, setAutoEscalateDays] = useState('7');

  // Notifications State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsCritical, setSmsCritical] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(true);
  const [autoTriageNotify, setAutoTriageNotify] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Profile and organization credentials updated.');
  };

  const handleSaveThresholds = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'ML risk threshold scoring model parameters updated.');
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('success', 'Notification alert routing preferences saved.');
  };

  const tabs = [
    { key: 'profile' as const, label: 'OFFICER PROFILE', icon: Users },
    { key: 'notifications' as const, label: 'ALERTS & BROADCAST', icon: Bell },
    { key: 'risk-thresholds' as const, label: 'ML RISK MODEL', icon: Sliders },
    { key: 'sources' as const, label: 'DATA FEEDS', icon: Database },
    { key: 'security' as const, label: 'SECURITY & KEYS', icon: Key },
    { key: 'audit' as const, label: 'AUDIT LOGS', icon: History },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div>
        <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-1">
          — SYSTEM CONFIGURATION
        </div>
        <h1 className="font-bebas text-[36px] sm:text-[44px] tracking-wide text-white leading-none uppercase">
          REGULATORY SETTINGS
        </h1>
        <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
          Configure officer credentials, ML risk sensitivity cutoffs, and connected laboratory telemetry feeds.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#26282c] flex gap-2 overflow-x-auto" role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2.5 text-[12px] font-mono font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'border-[#22c55e] text-[#22c55e] bg-[#22c55e]/5'
                  : 'border-transparent text-[#9ca3af] hover:text-white'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile & Org */}
      {activeTab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="space-y-5">
          <Card>
            <CardTitle>OFFICER CREDENTIALS</CardTitle>
            <CardDescription>Government credentials and officer details associated with enforcement actions.</CardDescription>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
              <Input label="Officer Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
              <Input label="Designation / Role" value={role} onChange={(e) => setRole(e.target.value)} required />
              <Input label="Government Email (.gov.in)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Official Contact Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
              <div className="sm:col-span-2">
                <Input label="Assigned Jurisdiction / Authority" value={org} onChange={(e) => setOrg(e.target.value)} required />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button type="submit" className="bg-[#22c55e] hover:bg-[#16a34a] text-white">Save Changes</Button>
            </div>
          </Card>

          <Card>
            <CardTitle>REGIONAL DEPARTMENT SCOPE</CardTitle>
            <CardDescription>Territory jurisdiction for automated signal triage.</CardDescription>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-[13px] font-mono">
              <div className="p-3.5 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c]">
                <div className="text-[#9ca3af] text-[10px] font-bold uppercase">ZONE</div>
                <div className="font-bold text-white mt-1">West India - Zone 1</div>
              </div>
              <div className="p-3.5 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c]">
                <div className="text-[#9ca3af] text-[10px] font-bold uppercase">DISTRICT COVERAGE</div>
                <div className="font-bold text-white mt-1">Pune, Mumbai, Nagpur + 4</div>
              </div>
              <div className="p-3.5 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c]">
                <div className="text-[#9ca3af] text-[10px] font-bold uppercase">JURISDICTION CODE</div>
                <div className="font-bold text-[#22c55e] mt-1">MH-FDA-REG-09</div>
              </div>
            </div>
          </Card>
        </form>
      )}

      {/* Tab 2: Notifications */}
      {activeTab === 'notifications' && (
        <form onSubmit={handleSaveNotifications} className="space-y-5">
          <Card>
            <CardTitle>ALERT NOTIFICATION ROUTING</CardTitle>
            <CardDescription>Configure how high-priority risk spikes and lab anomalies are communicated to your team.</CardDescription>
            <div className="space-y-3 mt-5 font-mono text-[13px]">
              <label className="flex items-start gap-3 p-4 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c] hover:border-[#4b5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#26282c] text-[#22c55e] focus:ring-[#22c55e]"
                />
                <div>
                  <div className="font-bold text-white">Email Alerts on Critical & High Risk Flags</div>
                  <div className="text-[12px] text-[#9ca3af]">Receive instant dispatches when an establishment crosses the high-risk threshold.</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c] hover:border-[#4b5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={smsCritical}
                  onChange={(e) => setSmsCritical(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#26282c] text-[#22c55e] focus:ring-[#22c55e]"
                />
                <div>
                  <div className="font-bold text-white">SMS / Priority Emergency Broadcast</div>
                  <div className="text-[12px] text-[#9ca3af]">Send urgent SMS to duty inspection officers for suspected food contamination outbreaks.</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c] hover:border-[#4b5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={dailyDigest}
                  onChange={(e) => setDailyDigest(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#26282c] text-[#22c55e] focus:ring-[#22c55e]"
                />
                <div>
                  <div className="font-bold text-white">Morning Intelligence Digest (08:00 AM)</div>
                  <div className="text-[12px] text-[#9ca3af]">Summary of new citizen complaints, lab test results, and prioritized inspection targets for the day.</div>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-[#26282c] rounded-[var(--radius-md)] bg-[#18191c] hover:border-[#4b5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoTriageNotify}
                  onChange={(e) => setAutoTriageNotify(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-[#26282c] text-[#22c55e] focus:ring-[#22c55e]"
                />
                <div>
                  <div className="font-bold text-white">Automated AI Agentic Decision Webhooks</div>
                  <div className="text-[12px] text-[#9ca3af]">Broadcast JSON payloads to state dispatch systems when AI actions are finalized.</div>
                </div>
              </label>
            </div>
            <div className="mt-6 flex justify-end">
              <Button type="submit" className="bg-[#22c55e] hover:bg-[#16a34a] text-white">Save Preferences</Button>
            </div>
          </Card>
        </form>
      )}

      {/* Tab 3: Risk Model & AI */}
      {activeTab === 'risk-thresholds' && (
        <form onSubmit={handleSaveThresholds} className="space-y-5">
          <Card>
            <CardTitle>ML RISK SCORING THRESHOLDS</CardTitle>
            <CardDescription>Adjust the sensitivity cut-offs for risk classification tiers across the inspection engine.</CardDescription>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
              <Input
                label="Critical Risk Threshold (0-100)"
                type="number"
                min="70"
                max="95"
                value={criticalThreshold}
                onChange={(e) => setCriticalThreshold(e.target.value)}
                hint="Current: ≥ 80 triggers 48h audit dispatch"
              />
              <Input
                label="High Risk Cutoff (0-100)"
                type="number"
                min="50"
                max="79"
                value={highThreshold}
                onChange={(e) => setHighThreshold(e.target.value)}
                hint="Current: ≥ 60 flags for priority review"
              />
              <Input
                label="Medium Risk Cutoff (0-100)"
                type="number"
                min="25"
                max="49"
                value={mediumThreshold}
                onChange={(e) => setMediumThreshold(e.target.value)}
                hint="Current: ≥ 35 adds to monitoring queue"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-[#26282c]">
              <CardTitle>AI DECISION CRITERIA</CardTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <Select
                  label="Confidence Ceiling"
                  options={[
                    { value: '0.85', label: 'Conservative (≥ 85% confidence required)' },
                    { value: '0.75', label: 'Balanced (≥ 75% confidence required)' },
                    { value: '0.65', label: 'Aggressive Early-Warning (≥ 65% confidence)' },
                  ]}
                />
                <Input
                  label="Auto-Escalate Unresolved Days"
                  type="number"
                  value={autoEscalateDays}
                  onChange={(e) => setAutoEscalateDays(e.target.value)}
                  hint="Escalates to State Commissioner if unaddressed"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-[12px] font-mono text-[#9ca3af]">
                <Shield size={14} className="text-[#22c55e]" />
                Audit recorded under: <span className="text-white font-bold">OFFICER-MH-4019</span>
              </div>
              <Button type="submit" className="bg-[#22c55e] hover:bg-[#16a34a] text-white">Update Parameters</Button>
            </div>
          </Card>
        </form>
      )}

      {/* Tab 4: Data Feeds */}
      {activeTab === 'sources' && (
        <Card>
          <CardTitle>CONNECTED REGULATORY FEEDS</CardTitle>
          <CardDescription>Live telemetry pipelines ingesting laboratory swabs and citizen reports.</CardDescription>
          <div className="mt-5 space-y-3 font-mono">
            {[
              { name: 'National Citizen Food Complaint Portal (FoSCoRIS)', status: 'LIVE SYNC', rate: 'Real-time webhook', state: 'success' },
              { name: 'State Food Testing Laboratories Network (SFTL)', status: 'LIVE SYNC', rate: 'Every 2 hours', state: 'success' },
              { name: 'FSSAI Central Business License Registry', status: 'LIVE SYNC', rate: 'Daily 04:00 AM', state: 'success' },
              { name: 'National Food Recall & Import Rejection Feed', status: 'LIVE SYNC', rate: 'Hourly', state: 'success' },
              { name: 'Public Dining Reviews & Social Hygiene Web Crawler', status: 'DEGRADED', rate: 'Rate limited (Retrying)', state: 'warning' },
              { name: 'IMD Monsoon Weather Risk API', status: 'LIVE SYNC', rate: 'Every 6 hours', state: 'success' },
            ].map((feed, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 border border-[#26282c] rounded-[var(--radius-md)] gap-2 bg-[#18191c]">
                <div className="flex items-start gap-2.5">
                  <Database size={16} className="text-[#22c55e] mt-0.5" />
                  <div>
                    <div className="text-[13px] font-bold text-white">{feed.name}</div>
                    <div className="text-[11px] text-[#9ca3af]">FREQUENCY: {feed.rate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <Badge status={feed.state === 'success' ? 'success' : 'warning'} dot>
                    {feed.status}
                  </Badge>
                  <Button variant="outline" size="sm">Configure</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab 5: Security */}
      {activeTab === 'security' && (
        <div className="space-y-5">
          <Card>
            <CardTitle>AUTHENTICATION & CRYPTO KEYS</CardTitle>
            <CardDescription>Cryptographic access tokens for mobile inspection field units.</CardDescription>
            <div className="mt-4 p-4 border border-[#26282c] rounded-[var(--radius-md)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#18191c]">
              <div>
                <div className="text-[13px] font-mono font-bold text-white">Regional Node Key (Production)</div>
                <div className="font-mono text-[12px] text-[#9ca3af] mt-0.5">vx_live_sec_9941a0b3f88192********************</div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Roll Key</Button>
                <Button variant="secondary" size="sm">Copy</Button>
              </div>
            </div>
          </Card>

          <Card>
            <CardTitle>SECURITY CERTIFICATION</CardTitle>
            <div className="mt-3 flex items-center gap-3 p-4 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-[var(--radius-md)] text-[13px] font-mono text-[#22c55e]">
              <CheckCircle2 size={20} className="flex-shrink-0" />
              <div>
                <span className="font-bold">MFA & Government PKI SmartCard Verified.</span> Session meets Tier-3 GovTech security compliance standards.
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tab 6: Audit Logs */}
      {activeTab === 'audit' && (
        <Card>
          <CardTitle>IMMUTABLE ENFORCEMENT AUDIT TRAIL</CardTitle>
          <CardDescription>Tamper-proof chronological record of AI suggestions and officer approvals.</CardDescription>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-[12px] font-mono">
              <thead>
                <tr className="border-b border-[#26282c] text-[#9ca3af] font-bold text-left uppercase">
                  <th className="pb-3">Timestamp</th>
                  <th className="pb-3">Actor</th>
                  <th className="pb-3">Action / Event</th>
                  <th className="pb-3">Target</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#26282c]">
                {[
                  { time: '2026-08-16 19:42', actor: 'Dr. Anil Kumar', event: 'Approved AI Priority Audit (48h)', target: 'Green Leaf Kitchen', status: 'Enforced' },
                  { time: '2026-08-16 18:15', actor: 'AI Engine v2.4', event: 'Risk Score upgraded to 82 (Critical)', target: 'Green Leaf Kitchen', status: 'Auto-Trigger' },
                  { time: '2026-08-16 14:02', actor: 'Lab Integration SFTL', event: 'Ingested Microbial Swab Test #L-001', target: 'Central Market Foods', status: 'Processed' },
                  { time: '2026-08-15 11:30', actor: 'Priya Joshi (Auditor)', event: 'Logged Inspection: Critical Violation', target: 'Desi Dhaba Express', status: 'Submitted' },
                  { time: '2026-08-15 09:10', actor: 'System Supervisor', event: 'Updated Seasonal Monsoon multiplier to 1.4x', target: 'Zone-1 Districts', status: 'System' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-[#18191c]">
                    <td className="py-3 text-[#9ca3af]">{row.time}</td>
                    <td className="py-3 font-bold text-white">{row.actor}</td>
                    <td className="py-3 text-[#d1d5db]">{row.event}</td>
                    <td className="py-3 font-bold text-[#22c55e]">{row.target}</td>
                    <td className="py-3"><Badge status="neutral">{row.status.toUpperCase()}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
