import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'ADDITIVES', href: '/#additives' },
  { label: 'SAFE SWAPS', href: '/#safe-swaps' },
  { label: 'READ LABELS', href: '/#read-labels' },
  { label: 'RISK RADAR', href: '/#risk-radar' },
  { label: 'TAKE ACTION', href: '/contact' },
];

export function PublicNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0c0d0e]/95 backdrop-blur-md border-b border-[#26282c]" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-18">
        {/* Logo - CLEANPLATE / VIKSITX */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex items-center tracking-wider">
            <span className="font-bebas text-[28px] sm:text-[32px] text-white tracking-widest leading-none">
              CLEAN<span className="text-[#22c55e]">PLATE</span>
            </span>
            <span className="ml-2 px-1.5 py-0.5 rounded bg-[#22c55e]/10 border border-[#22c55e]/40 text-[#22c55e] text-[10px] font-mono font-bold uppercase tracking-wider hidden sm:inline-block">
              ViksitX Intel
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[12px] font-mono font-bold tracking-widest text-[#9ca3af] hover:text-white transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-[12px] font-mono font-bold tracking-wider text-[#f5f5f0] hover:text-white bg-[#18191c] hover:bg-[#26282c] border border-[#26282c] px-4 py-2 rounded-[var(--radius-md)] transition-all cursor-pointer"
          >
            <ShieldAlert size={14} className="text-[#22c55e]" />
            REGULATORY PORTAL <ArrowRight size={12} />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 text-[#f5f5f0] hover:bg-[#18191c] rounded-md cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-[#26282c] bg-[#0c0d0e] px-6 py-5 space-y-4"
          >
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block text-[14px] font-mono font-bold tracking-widest text-[#9ca3af] hover:text-[#22c55e]"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <div className="pt-4 border-t border-[#26282c]">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 text-[13px] font-mono font-bold text-white bg-[#22c55e] hover:bg-[#16a34a] py-2.5 rounded-[var(--radius-md)]"
              >
                INSPECTOR & OFFICIAL LOGIN <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
