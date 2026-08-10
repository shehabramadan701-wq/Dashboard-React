import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/layout/Layout';
import Dashboard from '@/pages/admin/Dashboard';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import type { Role } from '@/types';

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: Role[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/dashboard" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Sales */}
        <Route path="/sales" element={<PlaceholderPage title="Sales" description="All sales transactions" />} />
        <Route path="/sales/new" element={<ProtectedRoute roles={['OPERATION', 'GM', 'OWNER']}><PlaceholderPage title="Add Sale" description="Record a new sale" /></ProtectedRoute>} />
        <Route path="/sales/:id" element={<PlaceholderPage title="Sale Details" />} />
        <Route path="/sales/:id/edit" element={<PlaceholderPage title="Edit Sale" />} />
        <Route path="/agents" element={<PlaceholderPage title="Agents" description="Sales agent management" />} />
        <Route path="/projects" element={<PlaceholderPage title="Projects" description="Real estate projects" />} />
        <Route path="/units" element={<PlaceholderPage title="Units" description="Available units" />} />

        {/* Financial */}
        <Route path="/payments" element={<PlaceholderPage title="Payments" description="Collection tracking" />} />
        <Route path="/payments/new" element={<PlaceholderPage title="Add Payment" />} />
        <Route path="/expenses" element={<PlaceholderPage title="Expenses" description="Expense management" />} />
        <Route path="/expenses/new" element={<PlaceholderPage title="Add Expense" />} />
        <Route path="/closing" element={<PlaceholderPage title="Monthly Closing" description="Financial period closing" />} />
        <Route path="/reports" element={<PlaceholderPage title="Reports" description="Performance reports" />} />

        {/* System */}
        <Route path="/users" element={<ProtectedRoute roles={['OWNER']}><PlaceholderPage title="Users" description="System users & roles" /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute roles={['OWNER']}><PlaceholderPage title="Settings" description="System configuration" /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
