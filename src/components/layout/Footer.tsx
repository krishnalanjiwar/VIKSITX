import { Link } from 'react-router-dom';
import { PhoneCall, ShieldAlert, CheckCircle, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#080809] text-[#9ca3af] border-t border-[#26282c]">
      {/* ─── Emergency & Consumer Notice Strip ─── */}
      <div className="border-b border-[#26282c] bg-[#111214] py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/30 text-[#22c55e] flex items-center justify-center flex-shrink-0">
              <PhoneCall size={18} />
            </div>
            <div>
              <div className="text-white font-mono font-bold text-[14px]">CONSUMER & FOOD SAFETY HOTLINE</div>
              <div className="text-[12px] text-[#9ca3af]">24/7 Citizen incident intake for unhygienic food, chemical adulteration, and foodborne illness</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-[12px] font-mono">
            <a
              href="tel:1800112100"
              className="px-4 py-2 bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold rounded-[var(--radius-md)] transition-colors flex items-center gap-2"
            >
              <PhoneCall size={13} /> 1800-11-2100
            </a>
            <Link
              to="/contact"
              className="px-4 py-2 bg-[#18191c] hover:bg-[#26282c] border border-[#26282c] text-white font-bold rounded-[var(--radius-md)] transition-colors"
            >
              FILE COMPLAINT →
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Main Footer Sitemap ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Col 1: Brand & Mission */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bebas text-[28px] text-white tracking-widest leading-none">
                CLEAN<span className="text-[#22c55e]">PLATE</span>
              </span>
              <span className="bg-[#22c55e]/15 text-[#22c55e] font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border border-[#22c55e]/30">
                VIKSITX
              </span>
            </div>
            <p className="text-[14px] font-editorial italic text-[#cbd5e1] leading-relaxed max-w-sm mb-4">
              Investigative food safety awareness meets regulatory machine intelligence. Uncovering hidden chemical additives, deceptive label loopholes, and empowering public safety teams.
            </p>
            <div className="flex items-center gap-2 text-[12px] font-mono text-[#9ca3af] bg-[#131416] p-2.5 rounded-[var(--radius-md)] border border-[#26282c] max-w-sm">
              <ShieldAlert size={15} className="text-[#22c55e] flex-shrink-0" />
              <span>Independent Evidence & Public Transparency Standard.</span>
            </div>
          </div>

          {/* Col 2: Knowledge Base */}
          <div>
            <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest mb-4">AWARENESS</h4>
            <ul className="space-y-2.5 text-[13px] font-mono">
              <li><a href="/#additives" className="hover:text-white transition-colors">Banned Additives</a></li>
              <li><a href="/#safe-swaps" className="hover:text-white transition-colors">Safer Food Swaps</a></li>
              <li><a href="/#read-labels" className="hover:text-white transition-colors">How to Read a Label</a></li>
              <li><a href="/#risk-radar" className="hover:text-white transition-colors">Restaurant Risk Radar</a></li>
            </ul>
          </div>

          {/* Col 3: Advocacy & Action */}
          <div>
            <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest mb-4">COMMUNITY</h4>
            <ul className="space-y-2.5 text-[13px] font-mono">
              <li><Link to="/contact" className="hover:text-white transition-colors">Report Chemical Risk</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Our Mission</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Request Educational Kits</Link></li>
            </ul>
          </div>

          {/* Col 4: Authority Portal */}
          <div>
            <h4 className="text-[11px] font-mono font-bold text-white uppercase tracking-widest mb-4">REGULATORS</h4>
            <ul className="space-y-2.5 text-[13px] font-mono">
              <li><Link to="/login" className="text-[#22c55e] font-bold hover:underline flex items-center gap-1">Inspector Log In <ExternalLink size={11} /></Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Command Center</Link></li>
              <li><Link to="/establishments" className="hover:text-white transition-colors">Establishment Directory</Link></li>
              <li><Link to="/alerts" className="hover:text-white transition-colors">AI Incident Triage</Link></li>
              <li><Link to="/analytics" className="hover:text-white transition-colors">Outbreak Analytics</Link></li>
            </ul>
          </div>
        </div>

        {/* ─── Bottom Bar ─── */}
        <div className="mt-12 pt-8 border-t border-[#26282c] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] font-mono text-[#6b7280]">
          <div>
            © {new Date().getFullYear()} ViksitX CleanPlate Food Safety Initiative. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#9ca3af]">
              <CheckCircle size={13} className="text-[#22c55e]" /> Precautionary Safety Principle
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
