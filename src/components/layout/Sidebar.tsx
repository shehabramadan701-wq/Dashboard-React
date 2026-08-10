import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, PlusCircle, Users, Building2, Home,
  CreditCard, Receipt, CheckSquare, FileBarChart, Shield, Settings,
  LogOut, ChevronRight, Sparkles,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { navSections, roleLabel } from '@/config/navigation';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard, ShoppingBag, PlusCircle, Users, Building2, Home,
  CreditCard, Receipt, CheckSquare, FileBarChart, Shield, Settings,
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  if (!user) return null;

  const sections = navSections(user.role);

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="fixed inset-0 z-30 bg-navy-900/40 lg:hidden" onClick={onClose} />}

      <aside
        className={cn(
          'fixed lg:sticky top-0 z-40 lg:z-auto h-screen w-[260px] flex-shrink-0',
          'bg-navy-900 text-navy-100 flex flex-col',
          'transition-transform duration-200 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo */}
        <div className="px-5 h-16 flex items-center gap-2.5 border-b border-white/[0.06]">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-900/40">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-white tracking-wide">JWT Panel</div>
            <div className="text-[10px] text-navy-400 font-medium">Real Estate &amp; Closing</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto sidebar-scroll px-3 py-4 space-y-6">
          {sections.map((section) => (
            <div key={section.title}>
              <div className="px-3 mb-2 text-[10px] font-semibold text-navy-500 uppercase tracking-wider">
                {section.title}
              </div>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = iconMap[item.icon] ?? LayoutDashboard;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          'group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          isActive
                            ? 'bg-brand-600 text-white shadow-sm'
                            : 'text-navy-300 hover:text-white hover:bg-white/[0.06]'
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon className={cn('w-[18px] h-[18px] flex-shrink-0', isActive ? 'text-white' : 'text-navy-400 group-hover:text-white')} />
                          <span className="flex-1">{item.label}</span>
                          {item.label === 'Add Sale' && (
                            <span className="text-[9px] font-bold bg-brand-500 text-white px-1.5 py-0.5 rounded">NEW</span>
                          )}
                          {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/70" />}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-white truncate">{user.name}</div>
              <div className="text-[11px] text-navy-400 truncate">{roleLabel(user.role)}</div>
            </div>
            <button
              onClick={logout}
              title="Logout"
              className="p-2 rounded-lg text-navy-400 hover:text-white hover:bg-white/[0.08] transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
