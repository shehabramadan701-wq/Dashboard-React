import axios from 'axios';
import type {
  DashboardStats,
  SalesOverviewPoint,
  AgentPerformance,
  ProjectPerformance,
  RecentSale,
  RecentPayment,
  ExpenseSummary,
  MonthlyClosing,
} from '@/types';
import {
  mockStats,
  mockSalesOverview,
  mockAgentPerformance,
  mockProjectPerformance,
  mockRecentSales,
  mockRecentPayments,
  mockExpenseSummary,
  mockMonthlyClosing,
} from './mockData';

const API_BASE = '/api/dashboard';
const USE_MOCK = true;

export const api = axios.create({ baseURL: API_BASE, timeout: 10000 });

function resolveMock<T>(data: T, delay = 600): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), delay));
}

async function fetchOrMock<T>(path: string, mock: T, delay = 600): Promise<T> {
  if (USE_MOCK) return resolveMock(mock, delay);
  const { data } = await api.get(path);
  return data as T;
}

export function getDashboardStats(): Promise<DashboardStats> {
  return fetchOrMock('/stats', mockStats);
}

export function getSalesOverview(): Promise<SalesOverviewPoint[]> {
  return fetchOrMock('/sales-overview', mockSalesOverview);
}

export function getAgentPerformance(): Promise<AgentPerformance[]> {
  return fetchOrMock('/agents', mockAgentPerformance);
}

export function getProjectPerformance(
  period: 'month' | 'quarter' | 'year' = 'month'
): Promise<ProjectPerformance[]> {
  return fetchOrMock(`/projects?period=${period}`, mockProjectPerformance);
}

export function getRecentSales(): Promise<RecentSale[]> {
  return fetchOrMock('/recent-sales', mockRecentSales);
}

export function getRecentPayments(): Promise<RecentPayment[]> {
  return fetchOrMock('/recent-payments', mockRecentPayments);
}

export function getExpenseSummary(): Promise<ExpenseSummary> {
  return fetchOrMock('/expenses', mockExpenseSummary);
}

export function getCurrentClosing(): Promise<MonthlyClosing> {
  return fetchOrMock('/closing', mockMonthlyClosing);
}
