import { useState, type FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('demo@fda.gov.in');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 600));
      navigate(from, { replace: true });
    } catch {
      setError('Invalid officer credentials. Please check and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-[#f5f5f0] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <span className="font-bebas text-[36px] text-white tracking-widest leading-none">
              CLEAN<span className="text-[#22c55e]">PLATE</span>
            </span>
          </Link>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30 rounded-[var(--radius-sm)] text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            <ShieldAlert size={12} /> RESTRICTED REGULATORY ACCESS
          </div>
          <h1 className="font-bebas text-[32px] tracking-wide text-white leading-none uppercase">
            REGULATORY PORTAL LOGIN
          </h1>
          <p className="text-[13px] font-editorial italic text-[#9ca3af] mt-1">
            Access the ViksitX Risk Intelligence Command Center and enforcement pipeline.
          </p>
        </div>

        <div className="bg-[#131416] border border-[#26282c] py-8 px-6 sm:px-10 rounded-[var(--radius-xl)] shadow-2xl">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-[#22c55e]/10 border border-[#22c55e]/40 rounded-[var(--radius-md)] text-[12px] font-mono text-[#22c55e]" role="alert">
                {error}
              </div>
            )}

            <Input
              label="Government Email (.gov.in)"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="officer@fda.gov.in"
            />

            <Input
              label="Secure Passkey"
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <div className="pt-2">
              <Button type="submit" loading={loading} className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-mono uppercase tracking-wider py-3">
                {loading ? 'AUTHENTICATING...' : 'AUTHENTICATE & ENTER PORTAL'} <ArrowRight size={14} />
              </Button>
            </div>
          </form>

          {/* Quick Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-[#26282c] text-center font-mono text-[11px] text-[#9ca3af]">
            <p className="font-bold text-white mb-1.5 uppercase">Demonstration Quick Access</p>
            <p className="text-[#6b7280]">Default credentials prefilled above for review.</p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="text-[12px] font-mono text-[#9ca3af] hover:text-white transition-colors">
            ← Return to Consumer Awareness Portal
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
