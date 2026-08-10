export type Role = 'OWNER' | 'GM' | 'OPERATION';

export type DealStatus = 'Completed' | 'Pending' | 'Cancelled';
export type PaymentStatus = 'Completed' | 'Pending' | 'Bounced';
export type PaymentMethod = 'Bank Transfer' | 'Cash' | 'Cheque' | 'Other';
export type PerformanceRating = 'Excellent' | 'Good' | 'Average' | 'Poor';
export type ClosingStatus = 'OPEN' | 'CLOSED' | 'IN_REVIEW';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface DashboardStats {
  totalSales: number;
  totalCollected: number;
  outstanding: number;
  totalDeals: number;
  totalCommission: number;
  totalExpenses: number;
  changes: {
    totalSales: number;
    totalCollected: number;
    outstanding: number;
    totalDeals: number;
    totalCommission: number;
    totalExpenses: number;
  };
}

export interface SalesOverviewPoint {
  month: string;
  sales: number;
  collections: number;
}

export interface AgentPerformance {
  id: string;
  name: string;
  deals: number;
  salesValue: number;
  collected: number;
  outstanding: number;
  commission: number;
  performance: PerformanceRating;
  target: number;
}

export interface ProjectPerformance {
  name: string;
  value: number;
  color: string;
}

export interface RecentSale {
  id: string;
  agent: string;
  project: string;
  unit: string;
  customer: string;
  saleValue: number;
  commission: number;
  date: string;
  status: DealStatus;
}

export interface RecentPayment {
  id: string;
  customer: string;
  project: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  status: PaymentStatus;
}

export interface ExpenseItem {
  category: string;
  amount: number;
  color: string;
}

export interface ExpenseSummary {
  items: ExpenseItem[];
  total: number;
}

export interface MonthlyClosing {
  month: string;
  year: number;
  status: ClosingStatus;
  sales: number;
  collected: number;
  commission: number;
  expenses: number;
  outstanding: number;
  closedAt?: string;
  closedBy?: string;
}

export interface NavItem {
  label: string;
  to: string;
  icon: string;
  roles: Role[];
  badge?: string;
}
