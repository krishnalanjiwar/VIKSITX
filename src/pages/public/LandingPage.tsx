import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ChevronDown, Check, X,
  Search, ArrowUpRight, FlaskConical, Leaf, ShieldCheck
} from 'lucide-react';
import { establishments } from '../../data/mock';

type AdditiveCategory = 'ALL' | 'CARCINOGEN' | 'NEUROTOXIN' | 'ENDOCRINE DISRUPTOR' | 'RESPIRATORY HAZARD';

interface Additive {
  id: string;
  name: string;
  category: 'CARCINOGEN' | 'NEUROTOXIN' | 'ENDOCRINE DISRUPTOR' | 'RESPIRATORY HAZARD';
  foundIn: string;
  bannedIn: string;
  risks: string;
  details: string;
}

const additivesData: Additive[] = [
  {
    id: 'potassium-bromate',
    name: 'POTASSIUM BROMATE',
    category: 'CARCINOGEN',
    foundIn: 'Bread, flour, baked goods, commercial pizza crusts',
    bannedIn: 'European Union, UK, Canada, Brazil, China, India (bakery ban)',
    risks: 'Classified as a Group 2B possible human carcinogen by IARC; induces renal cell tumors and thyroid follicular adenomas in animal assays.',
    details: 'Used as a flour maturing agent and dough conditioner to produce higher rise and uniform crumb. While theoretically converted to harmless bromide during baking, significant residues remain when baking times or temperatures are insufficient.',
  },
  {
    id: 'bvo',
    name: 'BROMINATED VEGETABLE OIL (BVO)',
    category: 'NEUROTOXIN',
    foundIn: 'Sports drinks, citrus sodas, flavored water syrups',
    bannedIn: 'European Union, Japan, UK, India, and banned by California AB 418',
    risks: 'Bioaccumulates in human adipose tissue and organs; linked to memory loss, tremors, impaired neurological development, and thyroid toxicity.',
    details: 'Used as an emulsifier to keep citrus flavoring oils suspended evenly in liquid so they don’t float to the top. Contains bromine, the same chemical element used in industrial flame retardants.',
  },
  {
    id: 'red-dye-3',
    name: 'RED DYE NO. 3 (ERYTHROSINE)',
    category: 'CARCINOGEN',
    foundIn: 'Maraschino cherries, candy, cake frostings, popsicles, pharmaceuticals',
    bannedIn: 'Banned in EU cosmetics and foods (except cocktail cherries); banned in US cosmetics in 1990 but remains in thousands of foods',
    risks: 'Recognized thyroid carcinogen; shown to trigger behavioral hyperactivity, attention disruption, and neurobehavioral issues in children.',
    details: 'A synthetic coal-tar-derived dye used exclusively for cosmetic coloring in candies, strawberry yogurts, and children’s medicine syrups to create an artificial bright cherry-red appearance.',
  },
  {
    id: 'titanium-dioxide',
    name: 'TITANIUM DIOXIDE (E171)',
    category: 'CARCINOGEN',
    foundIn: 'Candy, chewing gum, white sauces, coffee creamers, salad dressings',
    bannedIn: 'European Union (EFSA concluded E171 can no longer be considered safe as a food additive in 2022)',
    risks: 'Contains microscopic nanoparticles that penetrate gut barriers, bioaccumulate in internal organs, and cause DNA genotoxicity and chromosomal breaks.',
    details: 'An inorganic mineral pigment used solely to make processed foods appear unnaturally bright white, opaque, or smooth. Provides zero nutritional or preservation benefit.',
  },
  {
    id: 'ada',
    name: 'AZODICARBONAMIDE (ADA)',
    category: 'RESPIRATORY HAZARD',
    foundIn: 'Fast food hamburger buns, commercial sandwich bread, frozen pastries',
    bannedIn: 'European Union, Australia, UK, Singapore (punishable by fines and imprisonment)',
    risks: 'Thermal decomposition during baking produces semicarbazide and ethyl carbamate (urethane), known multi-organ carcinogens; causes occupational asthma.',
    details: 'Commonly known as the "yoga mat chemical" because it is also used industrially to create foamed plastics and synthetic leather. Acts as a bleaching agent and dough elasticity enhancer in commercial bakeries.',
  },
  {
    id: 'propylparaben',
    name: 'PROPYLPARABEN',
    category: 'ENDOCRINE DISRUPTOR',
    foundIn: 'Packaged corn tortillas, snack cakes, processed cheese spreads, trail mix',
    bannedIn: 'European Union food supply (EFSA revoked safe status in 2006)',
    risks: 'Acts as a synthetic xenoestrogen; disrupts male and female endocrine hormone pathways, reduces sperm count, and accelerates breast cancer cell proliferation.',
    details: 'A petrochemical preservative belonging to the paraben family added to extend the shelf life of moist baked goods by inhibiting fungal and mold growth.',
  },
];

const saferSwaps = [
  {
    avoid: 'Conventional white bread',
    choose: 'Sourdough or organic whole wheat',
    note: 'Eliminates potassium bromate and ADA',
  },
  {
    avoid: 'Colored sports drinks',
    choose: 'Coconut water or plain water with electrolytes',
    note: 'No BVO or artificial dyes',
  },
  {
    avoid: 'Packaged snack chips',
    choose: 'Popcorn, nuts, or veggie chips with minimal ingredients',
    note: 'Avoids BHA, BHT, and artificial colors',
  },
  {
    avoid: 'Conventional mac and cheese',
    choose: 'Organic mac and cheese or homemade',
    note: 'Eliminates Yellow 5 and Yellow 6',
  },
  {
    avoid: 'Bright candy and gum',
    choose: 'Dark chocolate or naturally-colored confections',
    note: 'No Red 40, Yellow 5, Titanium Dioxide',
  },
  {
    avoid: 'Fast food buns and rolls',
    choose: 'Bakery bread with <5 ingredients',
    note: 'No azodicarbonamide',
  },
];

export default function LandingPage() {
  const [activeCategory, setActiveCategory] = useState<AdditiveCategory>('ALL');
  const [expandedAdditive, setExpandedAdditive] = useState<string | null>('potassium-bromate');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAdditives = additivesData.filter((item) => {
    const matchesCat = activeCategory === 'ALL' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.foundIn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#0c0d0e] text-[#f5f5f0] min-h-screen">
      {/* ─── 1. HERO SECTION (FULL-BLEED PANORAMIC BACKGROUND) ─── */}
      <section className="relative min-h-[660px] lg:min-h-[760px] flex flex-col justify-between pt-10 sm:pt-16 pb-12 sm:pb-16 border-b border-[#26282c] overflow-hidden">
        {/* Full-Width Panoramic Fruits, Beverages & Testing Equipment Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/food-quality-panoramic.jpg"
            alt="Panoramic food safety testing background with fresh fruits, cold-pressed beverages, pH sensors, refractometer, and laboratory microscope"
            className="w-full h-full object-cover object-right md:object-center"
          />
          {/* Calibrated Dark Gradients: Dark on left for text legibility, transparent in center and right for fruits & beverages */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0d0e] via-[#0c0d0e]/85 md:via-[#0c0d0e]/60 to-[#0c0d0e]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0e] via-transparent to-[#0c0d0e]/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0d0e]/75 via-transparent to-[#0c0d0e]" />
        </div>

        {/* Hero Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full my-auto">
          <div className="max-w-2xl">
            <h1 className="font-bebas text-[68px] sm:text-[90px] md:text-[106px] lg:text-[120px] leading-[0.88] tracking-tight uppercase mb-6 drop-shadow-md">
              <span className="text-[#22c55e]">FDA</span> TESTED.<br />
              <span className="text-white">SCIENCE PROVEN.</span><br />
              <span className="text-white">FOOD YOU CAN TRUST.</span>
            </h1>

            <p className="text-[16px] sm:text-[19px] font-editorial italic text-[#cbd5e1] leading-relaxed mb-8 max-w-xl">
              ViksitX analyzes your food for harmful additives and contaminants using{' '}
              <span className="text-[#22c55e] not-italic font-semibold underline decoration-[#22c55e]/40">FDA–aligned</span>{' '}
              testing methods and advanced detection technology.
            </p>

            {/* 3 Feature Rows */}
            <div className="space-y-3.5 mb-8 max-w-lg">
              <div className="flex items-start gap-3.5 p-2 rounded-[var(--radius-md)] bg-[#131416]/75 backdrop-blur-md border border-[#26282c]/80">
                <div className="w-9 h-9 rounded-full bg-[#18191c] border border-[#26282c] flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-sm">
                  <FlaskConical size={17} className="text-[#22c55e]" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-white leading-tight">FDA Aligned Methods</h4>
                  <p className="text-[12px] text-[#9ca3af]">Tests follow FDA guidelines and protocols</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-2 rounded-[var(--radius-md)] bg-[#131416]/75 backdrop-blur-md border border-[#26282c]/80">
                <div className="w-9 h-9 rounded-full bg-[#18191c] border border-[#26282c] flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-sm">
                  <Leaf size={17} className="text-[#22c55e]" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-white leading-tight">Advanced Detection</h4>
                  <p className="text-[12px] text-[#9ca3af]">Detects harmful additives and contaminants</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-2 rounded-[var(--radius-md)] bg-[#131416]/75 backdrop-blur-md border border-[#26282c]/80">
                <div className="w-9 h-9 rounded-full bg-[#18191c] border border-[#26282c] flex items-center justify-center text-white flex-shrink-0 mt-0.5 shadow-sm">
                  <ShieldCheck size={17} className="text-[#38bdf8]" />
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-white leading-tight">Real-Time Results</h4>
                  <p className="text-[12px] text-[#9ca3af]">Fast, accurate insights you can rely on</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-1">
              <a
                href="#risk-radar"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[var(--radius-md)] bg-[#0c0d0e]/80 hover:bg-[#22c55e] border border-[#22c55e] text-[#22c55e] hover:text-white font-mono text-[12px] sm:text-[13px] font-bold uppercase tracking-widest transition-all shadow-lg cursor-pointer"
              >
                EXPLORE RISK RADAR →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom FDA Alignment Card */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full mt-10">
          <div className="p-4 sm:p-5 rounded-[var(--radius-xl)] bg-[#111214]/90 backdrop-blur-md border border-[#26282c] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <p className="font-editorial italic text-[15px] sm:text-[16px] text-[#cbd5e1] text-center sm:text-left">
              Aligned with FDA standards for food safety testing and consumer protection.
            </p>
            <div className="flex items-center gap-3.5 flex-shrink-0">
              <div className="px-3 py-1 bg-white text-black font-extrabold font-mono tracking-widest text-[20px] rounded-[var(--radius-sm)] leading-none flex items-center justify-center">
                FDA
              </div>
              <div className="text-left font-mono font-bold text-[11px] text-white leading-tight uppercase tracking-wider">
                U.S. FOOD & DRUG<br />
                <span className="text-[#9ca3af]">ADMINISTRATION</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. "WHY IS THIS HAPPENING?" BANNER SECTION ─── */}
      <section className="bg-[#22c55e] text-white py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Headline */}
          <div className="lg:col-span-5">
            <h2 className="font-bebas text-[64px] sm:text-[88px] md:text-[104px] leading-[0.9] tracking-tight uppercase text-white">
              WHY IS<br />
              THIS<br />
              HAPPENING?
            </h2>
          </div>

          {/* Right Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-[16px] sm:text-[18px] font-editorial text-white/95 leading-relaxed">
            <p>
              The FDA relies on a system called <strong className="font-bold text-white underline decoration-white/60 decoration-2">"Generally Recognized as Safe" (GRAS)</strong> — which allows food companies to self-certify that their ingredients are safe without independent FDA review. This means manufacturers, not regulators, decide what goes in your food.
            </p>
            <p>
              Unlike Europe's precautionary principle — which requires proof of safety <em className="italic font-medium">before</em> approval — the US and outdated frameworks require proof of harm after the fact. By the time evidence accumulates, citizens have been consuming these substances for decades.
            </p>
            <p className="pt-2 border-t border-white/20 text-white font-bold">
              <span className="font-mono text-[14px] uppercase tracking-wider block mb-1 text-white/80">The Result:</span>
              A food supply riddled with chemicals that other developed nations banned years ago, often still labeled as "natural" or sold in products marketed directly to children.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 3. "BANNED ELSEWHERE, LEGAL HERE" EVIDENCE RADAR ─── */}
      <section id="additives" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-b border-[#26282c]">
        <div className="mb-12">
          <div className="text-[12px] font-mono font-bold tracking-widest text-[#9ca3af] uppercase mb-2">
            — THE EVIDENCE
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="font-bebas text-[54px] sm:text-[76px] md:text-[90px] leading-[0.92] tracking-tight uppercase">
              <span className="text-[#f5f5f0] block">BANNED</span>
              <span className="text-[#f5f5f0] block">ELSEWHERE,</span>
              <span className="text-[#22c55e] block">LEGAL HERE</span>
            </h2>

            {/* Filter Pills & Search */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]" />
                <input
                  type="text"
                  placeholder="Filter by name or food item..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-[12px] font-mono bg-[#18191c] border border-[#26282c] rounded-[var(--radius-sm)] text-[#f5f5f0] placeholder:text-[#6b7280] focus:outline-none focus:border-[#22c55e]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['ALL', 'CARCINOGEN', 'NEUROTOXIN', 'ENDOCRINE DISRUPTOR', 'RESPIRATORY HAZARD'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 text-[11px] sm:text-[12px] font-mono font-bold rounded-[var(--radius-sm)] border uppercase tracking-wider transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-white text-black border-white'
                        : 'bg-[#18191c] text-[#9ca3af] border-[#26282c] hover:border-[#4b5563] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Additives List */}
        <div className="divide-y divide-[#26282c] border-y border-[#26282c]">
          {filteredAdditives.map((additive) => {
            const isExpanded = expandedAdditive === additive.id;
            return (
              <div key={additive.id} className="py-5 transition-colors hover:bg-[#131416]/60">
                <button
                  onClick={() => setExpandedAdditive(isExpanded ? null : additive.id)}
                  className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="w-5 h-5 rounded-full border-2 border-[#22c55e] flex items-center justify-center mt-1 flex-shrink-0">
                      <X size={12} className="text-[#22c55e] stroke-[3]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <span className="font-bebas text-[24px] sm:text-[30px] tracking-wide text-[#f5f5f0] leading-none">
                          {additive.name}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40">
                          {additive.category}
                        </span>
                      </div>
                      <div className="text-[14px] font-mono text-[#9ca3af]">
                        Found in: <span className="text-[#d1d5db]">{additive.foundIn}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-[#9ca3af] transition-transform duration-200 mt-1 flex-shrink-0 ${
                      isExpanded ? 'rotate-180 text-[#22c55e]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-5 pl-8 sm:pl-9 space-y-3 text-[14px]">
                        <div className="p-3.5 bg-[#18191c] rounded-[var(--radius-md)] border border-[#26282c]">
                          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#22c55e] mb-1">
                            International Prohibition Status:
                          </div>
                          <div className="text-[#f5f5f0] font-medium">{additive.bannedIn}</div>
                        </div>

                        <div className="p-3.5 bg-[#18191c] rounded-[var(--radius-md)] border border-[#26282c]">
                          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#ffb703] mb-1">
                            Documented Toxicological Hazards:
                          </div>
                          <div className="text-[#cbd5e1] leading-relaxed">{additive.risks}</div>
                        </div>

                        <p className="text-[13px] text-[#9ca3af] leading-relaxed italic">
                          {additive.details}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 4. "SAFER SWAPS" MATRIX ─── */}
      <section id="safe-swaps" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-b border-[#26282c]">
        <div className="max-w-3xl mb-14">
          <h2 className="font-bebas text-[54px] sm:text-[76px] md:text-[90px] leading-[0.92] tracking-tight uppercase mb-4">
            <span className="text-[#f5f5f0] block">SAFER</span>
            <span className="text-[#ffb703] block">SWAPS</span>
          </h2>
          <p className="text-[16px] sm:text-[18px] font-editorial italic text-[#cbd5e1] leading-relaxed">
            You don't need to overhaul your entire diet. These targeted substitutions eliminate the highest-risk additives from your daily intake.
          </p>
        </div>

        {/* 6-Card Grid (Exact screenshot match) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {saferSwaps.map((swap, idx) => (
            <div
              key={idx}
              className="bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] p-6 flex flex-col justify-between hover:border-[#4b5563] transition-all"
            >
              <div className="space-y-4 mb-4">
                {/* AVOID */}
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full border-2 border-[#22c55e] flex items-center justify-center mt-0.5 flex-shrink-0">
                    <X size={12} className="text-[#22c55e] stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#22c55e] block">
                      AVOID
                    </span>
                    <span className="text-[15px] font-medium text-[#9ca3af] line-through decoration-[#22c55e] decoration-2">
                      {swap.avoid}
                    </span>
                  </div>
                </div>

                {/* CHOOSE */}
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full border-2 border-[#22c55e] flex items-center justify-center mt-0.5 flex-shrink-0">
                    <Check size={12} className="text-[#22c55e] stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#22c55e] block">
                      CHOOSE
                    </span>
                    <span className="text-[15px] font-bold text-[#f5f5f0]">
                      {swap.choose}
                    </span>
                  </div>
                </div>
              </div>

              {/* Note */}
              <div className="pt-3 border-t border-[#26282c] text-[12px] font-editorial italic text-[#9ca3af]">
                {swap.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 5. "HOW TO READ A LABEL" PRACTICAL SKILLS ─── */}
      <section id="read-labels" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-b border-[#26282c]">
        <div className="mb-12">
          <div className="text-[12px] font-mono font-bold tracking-widest text-[#9ca3af] uppercase mb-2">
            — PRACTICAL SKILLS
          </div>
          <h2 className="font-bebas text-[54px] sm:text-[76px] md:text-[90px] leading-[0.92] tracking-tight uppercase mb-4">
            <span className="text-[#f5f5f0] block">HOW TO</span>
            <span className="text-[#f5f5f0] block">READ A</span>
            <span className="text-[#ffb703] block">LABEL</span>
          </h2>
          <p className="text-[16px] sm:text-[18px] font-editorial italic text-[#cbd5e1] max-w-2xl leading-relaxed">
            The ingredient label is your primary defense. Food companies rely on the fact that most people don't read them — or don't know what they're reading. Here's what to look for.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: The Golden Rule Callout Card */}
          <div className="lg:col-span-5 bg-[#18191c] border border-[#22c55e]/30 rounded-[var(--radius-xl)] p-7 relative overflow-hidden">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#22c55e] mb-3">
              THE GOLDEN RULE
            </div>
            <blockquote className="font-editorial text-[22px] sm:text-[26px] italic text-[#f5f5f0] leading-snug">
              "If the ingredient list is longer than 5 items and you don't recognize at least half of them, put it back."
            </blockquote>
            <div className="mt-6 pt-4 border-t border-[#26282c] text-[13px] text-[#9ca3af]">
              Simpler ingredient lists mean less room for industrial emulsifiers, bleaching chemicals, and petrochemical dyes.
            </div>
          </div>

          {/* Right: Key Label Literacy Insights (Screenshot 5 Match) */}
          <div className="lg:col-span-7 divide-y divide-[#26282c] border-y border-[#26282c]">
            {[
              {
                icon: '🔬',
                title: "If you can't pronounce it, research it",
                desc: 'Unfamiliar multisyllabic names are often synthetic preservatives, texturizers, or chemical stabilizers.',
              },
              {
                icon: '⚠️',
                title: '"Natural flavors" can hide dozens of synthetic chemicals',
                desc: 'The term "natural flavor" is an umbrella classification allowing proprietary chemical solvent blends.',
              },
              {
                icon: '📋',
                title: 'GRAS (Generally Recognized as Safe) is largely self-reported by manufacturers',
                desc: 'Companies are legally permitted to hire their own scientists to certify new additives without public FDA petitions.',
              },
              {
                icon: '🎨',
                title: '"No artificial colors" doesn\'t mean no artificial ingredients',
                desc: 'A product free of synthetic dyes may still contain chemical flavor enhancers, preservatives, and conditioners.',
              },
              {
                icon: '✏️',
                title: 'Shorter ingredient lists almost always mean fewer additives',
                desc: 'Whole foods and authentic artisan products rarely require more than 4 to 6 natural ingredients.',
              },
              {
                icon: '⚖️',
                title: 'Ingredients are listed by weight — what comes first is what\'s most present',
                desc: 'If sugar, high-fructose corn syrup, or refined seed oils are in the top 3 spots, they make up the bulk of the product.',
              },
            ].map((rule, idx) => (
              <div key={idx} className="py-4 flex items-start gap-4">
                <span className="text-[20px] flex-shrink-0 mt-0.5">{rule.icon}</span>
                <div>
                  <h3 className="text-[15px] sm:text-[16px] font-bold text-[#f5f5f0] mb-0.5 leading-snug">
                    {rule.title}
                  </h3>
                  <p className="text-[13px] text-[#9ca3af] leading-relaxed">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. VIKSITX DIGITAL RISK RADAR & ESTABLISHMENT SEARCH ─── */}
      <section id="risk-radar" className="py-20 sm:py-32 px-4 sm:px-8 max-w-7xl mx-auto border-b border-[#26282c]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[12px] font-mono font-bold tracking-widest text-[#22c55e] uppercase mb-2">
              — REGULATORY TRANSPARENCY
            </div>
            <h2 className="font-bebas text-[54px] sm:text-[76px] leading-[0.92] tracking-tight uppercase">
              <span className="text-[#f5f5f0] block">RESTAURANT &</span>
              <span className="text-[#22c55e] block">HYGIENE RADAR</span>
            </h2>
            <p className="text-[15px] font-editorial italic text-[#cbd5e1] mt-2 max-w-2xl">
              ViksitX aggregates live inspection records, citizen complaints, and lab test results to hold dining establishments accountable.
            </p>
          </div>
          <Link
            to="/establishments"
            className="inline-flex items-center gap-2 font-mono text-[13px] font-bold text-[#22c55e] hover:text-[#4ade80] uppercase tracking-wider"
          >
            SEARCH ALL ESTABLISHMENTS <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {establishments.slice(0, 4).map((est) => (
            <div
              key={est.id}
              className="bg-[#131416] border border-[#26282c] rounded-[var(--radius-xl)] p-5 flex flex-col justify-between hover:border-[#22c55e]/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#9ca3af]">
                    {est.type}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      est.riskLevel === 'critical'
                        ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/50'
                        : est.riskLevel === 'high'
                        ? 'bg-[#16a34a]/20 text-[#16a34a] border border-[#16a34a]/50'
                        : 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/50'
                    }`}
                  >
                    {est.riskLevel.toUpperCase()} RISK
                  </span>
                </div>
                <h3 className="font-bebas text-[22px] tracking-wide text-white mb-1">{est.name}</h3>
                <p className="text-[12px] text-[#9ca3af] mb-4">{est.city}, Maharashtra</p>

                <div className="p-3 bg-[#18191c] rounded-[var(--radius-md)] border border-[#26282c] space-y-1.5 text-[11px] font-mono mb-4">
                  <div className="flex justify-between">
                    <span className="text-[#9ca3af]">Risk Score:</span>
                    <strong className="text-white">{est.riskScore} / 100</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9ca3af]">Violations:</span>
                    <strong className={est.violationCount > 3 ? 'text-[#22c55e]' : 'text-white'}>
                      {est.violationCount} recorded
                    </strong>
                  </div>
                </div>
              </div>

              <Link
                to={`/establishments/${est.id}`}
                className="w-full text-center py-2 text-[12px] font-mono font-bold uppercase text-[#f5f5f0] bg-[#1e2023] hover:bg-[#26282c] rounded-[var(--radius-md)] border border-[#26282c] transition-colors"
              >
                VIEW FULL PROFILE →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 7. FINAL CALL TO ACTION ─── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto text-center">
        <h2 className="font-bebas text-[54px] sm:text-[84px] md:text-[100px] leading-[0.9] tracking-tight uppercase mb-6">
          <span className="text-[#f5f5f0] block">DEMAND</span>
          <span className="text-[#22c55e] block">CLEAN FOOD.</span>
        </h2>
        <p className="text-[17px] sm:text-[20px] font-editorial italic text-[#cbd5e1] mb-8 max-w-2xl mx-auto leading-relaxed">
          Report deceptive labels, unhygienic restaurants, and food contamination directly to regulatory inspection dispatchers.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#22c55e] hover:bg-[#16a34a] text-white text-[14px] font-mono font-bold px-8 py-4 rounded-[var(--radius-md)] uppercase tracking-wider transition-all"
          >
            REPORT A FOOD SAFETY ISSUE <ArrowRight size={16} />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-[#18191c] hover:bg-[#26282c] border border-[#26282c] text-white text-[14px] font-mono font-bold px-8 py-4 rounded-[var(--radius-md)] uppercase tracking-wider transition-all"
          >
            INSPECTOR DASHBOARD
          </Link>
        </div>
      </section>
    </div>
  );
}
