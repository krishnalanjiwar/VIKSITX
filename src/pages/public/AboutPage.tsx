import { motion, type Variants } from 'framer-motion';
import { Database, Users, Brain, CheckCircle } from 'lucide-react';

const fadeUp: Variants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };
const stagger: Variants = { visible: { transition: { staggerChildren: 0.08 } } };

export default function AboutPage() {
  return (
    <div className="bg-[#0c0d0e] text-[#f5f5f0] min-h-screen">
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <div className="text-[11px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-2">
            — THE REGULATORY CRISIS
          </div>
          <motion.h1 variants={fadeUp} className="font-bebas text-[48px] sm:text-[68px] tracking-wide text-white leading-none uppercase mb-6">
            THE FOOD-SAFETY TRANSPARENCY GAP
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[17px] sm:text-[19px] font-editorial italic text-[#cbd5e1] leading-relaxed mb-6">
            Food-safety agencies operate in a world of fragmented data. Consumer complaints come through one system. Inspection records live in another. Laboratory swabs sit in spreadsheets. Chemical additives slip through self-certified GRAS loopholes.
          </motion.p>
          <motion.p variants={fadeUp} className="text-[17px] sm:text-[19px] font-editorial italic text-[#cbd5e1] leading-relaxed mb-12">
            ViksitX CleanPlate exists to change that. We build the intelligence layer that connects public awareness with machine learning — uncovering toxic additives for consumers and prioritizing unannounced inspections for health authorities before outbreaks occur.
          </motion.p>

          <motion.div variants={stagger} className="space-y-10">
            <motion.div variants={fadeUp} className="p-6 bg-[#131416] rounded-[var(--radius-xl)] border border-[#26282c]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30 flex items-center justify-center"><Database size={18} /></div>
                <h2 className="font-bebas text-[24px] text-white tracking-wide">UNIFIED SIGNAL INGESTION</h2>
              </div>
              <p className="text-[14px] text-[#9ca3af] leading-relaxed">
                We aggregate data from citizen complaint portals, FSSAI / FDA inspection logs, state laboratory chemical assays, food recall advisories, and public dining reviews. Every signal is normalized, geo-located, and linked to the food business profile.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="p-6 bg-[#131416] rounded-[var(--radius-xl)] border border-[#26282c]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[#ffb703]/15 text-[#ffb703] border border-[#ffb703]/30 flex items-center justify-center"><Brain size={18} /></div>
                <h2 className="font-bebas text-[24px] text-white tracking-wide">PREDICTIVE TOXICITY & RISK SCORING</h2>
              </div>
              <p className="text-[14px] text-[#9ca3af] leading-relaxed">
                Our machine-learning models evaluate complaint velocity, recurring chemical violation profiles, cold-chain breaches, and seasonal monsoon patterns to predict which venues are most likely to fail before auditors step in.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="p-6 bg-[#131416] rounded-[var(--radius-xl)] border border-[#26282c]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30 flex items-center justify-center"><Users size={18} /></div>
                <h2 className="font-bebas text-[24px] text-white tracking-wide">HUMAN-IN-THE-LOOP PRECAUTIONARY PRINCIPLE</h2>
              </div>
              <p className="text-[14px] text-[#9ca3af] leading-relaxed">
                ViksitX assists human judgment, but never replaces regulatory accountability. AI agents propose priority inspections, sampling dispatches, and emergency notices, but every formal legal action requires human officer verification and approval.
              </p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-14 p-6 bg-[#18191c] rounded-[var(--radius-xl)] border border-[#26282c]">
            <h3 className="font-bebas text-[24px] text-white tracking-wide mb-4">OUR REGULATORY COMMITMENTS</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[12px]">
              {[
                'Precautionary Safety Principle',
                '100% Explainable ML Scoring',
                'Immutable Audit Trail Logs',
                'Cryptographic Data Provenance',
                'Tier-3 GovTech Role Access',
                'Zero Corporate Self-Certification Loophole',
              ].map(item => (
                <div key={item} className="flex items-center gap-2 text-[#d1d5db]">
                  <CheckCircle size={14} className="text-[#22c55e] flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
