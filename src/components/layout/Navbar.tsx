import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Menu, Search, Bell, Sun, Moon, Maximize2, Minimize2, ChevronDown, LogOut, User, Settings,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { roleLabel } from '@/config/navigation';
import { useLocalStorage } from '@/hooks';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export function Navbar({ onToggleSidebar }: NavbarProps) {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useLocalStorage('jwt-panel-dark', false);
  const [fullscreen, setFullscreen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setFullscreen(false);
    }
  }

  if (!user) return null;

  const notifications = [
    { id: 1, title: 'New payment received', desc: 'EGP 500K from Ahmed Mohamed', time: '5m ago' },
    { id: 2, title: 'Sale pending review', desc: 'SALE-2026-003 awaiting approval', time: '1h ago' },
    { id: 3, title: 'Closing reminder', desc: 'August closing is still open', time: '3h ago' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-navy-200/70">
      <div className="h-16 flex items-center gap-3 px-4 lg:px-6">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg text-navy-500 hover:bg-navy-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
          <input
            type="text"
            placeholder="Search sales, agents, projects, units…"
            className="w-full h-10 pl-9 pr-4 text-sm bg-navy-50 border border-navy-200 rounded-lg text-navy-700 placeholder:text-navy-400 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 focus:bg-white transition-colors"
          />
        </div>

        <div className="flex items-center gap-1 ml-auto">
          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative p-2 rounded-lg text-navy-500 hover:bg-navy-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-[18px] h-[18px]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger-500 rounded-full ring-2 ring-white" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-navy-200 shadow-elevated animate-slideDown overflow-hidden">
                <div className="px-4 py-3 border-b border-navy-100 flex items-center justify-between">
                  <span className="text-sm font-semibold text-navy-900">Notifications</span>
                  <span className="text-xs text-brand-600 font-medium">3 new</span>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-3 hover:bg-navy-50 border-b border-navy-50 last:border-0 cursor-pointer">
                      <div className="text-sm font-medium text-navy-800">{n.title}</div>
                      <div className="text-xs text-navy-500 mt-0.5">{n.desc}</div>
                      <div className="text-[11px] text-navy-400 mt-1">{n.time}</div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 text-center border-t border-navy-100">
                  <button className="text-xs text-brand-600 font-medium hover:text-brand-700">View all notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* Theme toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg text-navy-500 hover:bg-navy-100 transition-colors"
            title="Toggle theme"
          >
            {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg text-navy-500 hover:bg-navy-100 transition-colors hidden sm:block"
            title="Fullscreen"
          >
            {fullscreen ? <Minimize2 className="w-[18px] h-[18px]" /> : <Maximize2 className="w-[18px] h-[18px]" />}
          </button>

          <div className="w-px h-6 bg-navy-200 mx-1 hidden sm:block" />

          {/* User dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-2.5 pl-1.5 pr-2 py-1.5 rounded-lg hover:bg-navy-100 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-sm font-semibold">
                {user.name.charAt(0)}
              </div>
              <div className="hidden md:block text-left leading-tight">
                <div className="text-sm font-medium text-navy-800">{user.name}</div>
                <div className="text-[11px] text-navy-500">{roleLabel(user.role)}</div>
              </div>
              <ChevronDown className={cn('w-4 h-4 text-navy-400 transition-transform', menuOpen && 'rotate-180')} />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-xl border border-navy-200 shadow-elevated animate-slideDown overflow-hidden">
                <div className="px-4 py-3 border-b border-navy-100">
                  <div className="text-sm font-medium text-navy-900">{user.name}</div>
                  <div className="text-xs text-navy-500">{user.email}</div>
                </div>
                <div className="px-3 py-2 border-b border-navy-100">
                  <div className="text-[10px] font-semibold text-navy-400 uppercase tracking-wider px-1 mb-1.5">Switch role (demo)</div>
                  {(['OWNER', 'GM', 'OPERATION'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => switchRole(r)}
                      className={cn(
                        'w-full text-left px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors',
                        user.role === r ? 'bg-brand-50 text-brand-700' : 'text-navy-600 hover:bg-navy-50'
                      )}
                    >
                      {roleLabel(r)}
                    </button>
                  ))}
                </div>
                <div className="py-1">
                  <button className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-navy-600 hover:bg-navy-50 transition-colors">
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <button
                    onClick={() => navigate('/settings')}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-navy-600 hover:bg-navy-50 transition-colors"
                  >
                    <Settings className="w-4 h-4" /> Settings
                  </button>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
