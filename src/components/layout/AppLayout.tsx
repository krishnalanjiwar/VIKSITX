import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, BarChart3, Map, AlertTriangle, Search, Settings, Bell, Menu, X, ChevronLeft, LogOut, MessageSquare, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const sidebarItems = [
  { label: 'DASHBOARD', href: '/dashboard', icon: LayoutDashboard },
  { label: 'ESTABLISHMENTS', href: '/establishments', icon: Building2 },
  { label: 'COMPLAINTS', href: '/complaints', icon: MessageSquare },
  { label: 'ALERTS & ACTIONS', href: '/alerts', icon: AlertTriangle },
  { label: 'ANALYTICS', href: '/analytics', icon: BarChart3 },
  { label: 'MAP RADAR', href: '/map', icon: Map },
  { label: 'SETTINGS', href: '/settings', icon: Settings },
];

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-[#f5f5f0] flex">
      {/* Desktop sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col bg-[#111214] border-r border-[#26282c] transition-all duration-200 flex-shrink-0',
          collapsed ? 'w-16' : 'w-60'
        )}
      >
        <div className={cn('h-16 flex items-center border-b border-[#26282c] px-4', collapsed && 'justify-center')}>
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[#22c55e] flex items-center justify-center text-white font-extrabold flex-shrink-0">
              <ShieldAlert size={18} />
            </div>
            {!collapsed && (
              <div>
                <div className="font-bebas text-[20px] text-white tracking-widest leading-none">
                  CLEAN<span className="text-[#22c55e]">PLATE</span>
                </div>
                <div className="text-[9px] font-mono font-bold text-[#22c55e] uppercase tracking-wider">
                  ViksitX Intel
                </div>
              </div>
            )}
          </Link>
        </div>

        <nav className="flex-1 py-4 px-2.5 space-y-1" aria-label="App navigation">
          {sidebarItems.map((item) => {
            const active = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-[12px] font-mono font-bold tracking-wider transition-all',
                  active
                    ? 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40'
                    : 'text-[#9ca3af] hover:bg-[#18191c] hover:text-white',
                  collapsed && 'justify-center px-0'
                )}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={17} className={cn('flex-shrink-0', active ? 'text-[#22c55e]' : 'text-[#9ca3af]')} />
                {!collapsed && item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-2.5 border-t border-[#26282c]">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn('flex items-center gap-2 px-3 py-2 w-full rounded-[var(--radius-md)] text-[11px] font-mono text-[#9ca3af] hover:bg-[#18191c] hover:text-white cursor-pointer', collapsed && 'justify-center')}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <ChevronLeft size={16} className={cn('transition-transform', collapsed && 'rotate-180')} />
            {!collapsed && 'COLLAPSE'}
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.2 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-[#111214] z-50 border-r border-[#26282c] flex flex-col lg:hidden shadow-2xl"
            >
              <div className="h-16 flex items-center justify-between px-4 border-b border-[#26282c]">
                <Link to="/dashboard" className="flex items-center gap-2.5" onClick={() => setSidebarOpen(false)}>
                  <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[#22c55e] flex items-center justify-center text-white font-extrabold">
                    <ShieldAlert size={18} />
                  </div>
                  <div>
                    <div className="font-bebas text-[20px] text-white tracking-widest leading-none">
                      CLEAN<span className="text-[#22c55e]">PLATE</span>
                    </div>
                    <div className="text-[9px] font-mono font-bold text-[#22c55e] uppercase tracking-wider">
                      ViksitX Intel
                    </div>
                  </div>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 text-[#9ca3af] hover:bg-[#18191c] rounded-md cursor-pointer" aria-label="Close menu">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 py-4 px-2 space-y-1">
                {sidebarItems.map((item) => {
                  const active = location.pathname === item.href || location.pathname.startsWith(item.href + '/');
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-[12px] font-mono font-bold tracking-wider transition-colors',
                        active ? 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/40' : 'text-[#9ca3af] hover:bg-[#18191c] hover:text-white'
                      )}
                    >
                      <item.icon size={17} className={active ? 'text-[#22c55e]' : 'text-[#9ca3af]'} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-[#111214] border-b border-[#26282c] flex items-center justify-between px-4 sm:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-1.5 text-[#9ca3af] hover:bg-[#18191c] rounded-md cursor-pointer" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div className="hidden sm:flex items-center gap-2 bg-[#18191c] border border-[#26282c] rounded-[var(--radius-md)] px-3 py-1.5 w-72">
              <Search size={14} className="text-[#9ca3af]" />
              <input type="text" placeholder="Search establishments, alerts, tests..." className="bg-transparent text-[12px] font-mono outline-none w-full text-white placeholder:text-[#6b7280]" />
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <Link to="/alerts" className="p-2 text-[#9ca3af] hover:bg-[#18191c] hover:text-white rounded-[var(--radius-md)] relative cursor-pointer" aria-label="Active food safety alerts">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#22c55e] rounded-full ring-2 ring-[#111214]" />
            </Link>
            <div className="h-5 w-px bg-[#26282c]" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#22c55e]/20 border border-[#22c55e]/40 text-[#22c55e] flex items-center justify-center text-[12px] font-bold">
                AK
              </div>
              <div className="hidden sm:block">
                <div className="text-[12px] font-bold text-white leading-tight">Dr. Anil Kumar</div>
                <div className="text-[10px] text-[#9ca3af] leading-tight">Chief Inspector · MH-01</div>
              </div>
            </div>
            <Link to="/" className="p-2 text-[#9ca3af] hover:text-white hover:bg-[#18191c] rounded-[var(--radius-md)] cursor-pointer" title="Public site">
              <LogOut size={16} />
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#0c0d0e]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
