import type { NavItem, Role } from '@/types';

export const navConfig: NavItem[] = [
  // DASHBOARD
  { label: 'Dashboard', to: '/dashboard', icon: 'LayoutDashboard', roles: ['OWNER', 'GM', 'OPERATION'] },
  // SALES
  { label: 'Sales', to: '/sales', icon: 'ShoppingBag', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Add Sale', to: '/sales/new', icon: 'PlusCircle', roles: ['OPERATION'] },
  { label: 'Agents', to: '/agents', icon: 'Users', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Projects', to: '/projects', icon: 'Building2', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Units', to: '/units', icon: 'Home', roles: ['OWNER', 'GM', 'OPERATION'] },
  // FINANCIAL
  { label: 'Payments', to: '/payments', icon: 'CreditCard', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Expenses', to: '/expenses', icon: 'Receipt', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Closing', to: '/closing', icon: 'CheckSquare', roles: ['OWNER', 'GM', 'OPERATION'] },
  { label: 'Reports', to: '/reports', icon: 'FileBarChart', roles: ['OWNER', 'GM', 'OPERATION'] },
  // SYSTEM
  { label: 'Users', to: '/users', icon: 'Shield', roles: ['OWNER'] },
  { label: 'Settings', to: '/settings', icon: 'Settings', roles: ['OWNER'] },
];

export function navForRole(role: Role): NavItem[] {
  return navConfig.filter((item) => item.roles.includes(role));
}

export function navSections(role: Role): { title: string; items: NavItem[] }[] {
  const items = navForRole(role);
  return [
    { title: 'DASHBOARD', items: items.filter((i) => i.to === '/dashboard') },
    { title: 'SALES', items: items.filter((i) => ['/sales', '/sales/new', '/agents', '/projects', '/units'].includes(i.to)) },
    { title: 'FINANCIAL', items: items.filter((i) => ['/payments', '/expenses', '/closing', '/reports'].includes(i.to)) },
    { title: 'SYSTEM', items: items.filter((i) => ['/users', '/settings'].includes(i.to)) },
  ].filter((s) => s.items.length > 0);
}

export function roleLabel(role: Role): string {
  return role === 'OWNER' ? 'Owner' : role === 'GM' ? 'General Manager' : 'Operation';
}
