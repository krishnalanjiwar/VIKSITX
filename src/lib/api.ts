import type { Establishment, Inspection, Complaint, LabResult, Alert, DashboardStats, TrendPoint, PaginatedResponse, FilterState } from '../types';
import { establishments, inspections, complaints, labResults, alerts, dashboardStats, riskTrend, complaintTrend, riskDistribution, violationCategories } from '../data/mock';

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

function filterEstablishments(items: Establishment[], filters: Partial<FilterState>): Establishment[] {
  let result = [...items];
  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(e => e.name.toLowerCase().includes(q) || e.city.toLowerCase().includes(q) || e.address.toLowerCase().includes(q));
  }
  if (filters.riskLevel && filters.riskLevel !== 'all') {
    result = result.filter(e => e.riskLevel === filters.riskLevel);
  }
  if (filters.type && filters.type !== 'all') {
    result = result.filter(e => e.type === filters.type);
  }
  if (filters.status && filters.status !== 'all') {
    result = result.filter(e => e.status === filters.status);
  }
  if (filters.region) {
    result = result.filter(e => e.city.toLowerCase().includes(filters.region!.toLowerCase()));
  }
  if (filters.sortBy) {
    const order = filters.sortOrder === 'desc' ? -1 : 1;
    result.sort((a, b) => {
      const aVal = a[filters.sortBy as keyof Establishment];
      const bVal = b[filters.sortBy as keyof Establishment];
      if (typeof aVal === 'number' && typeof bVal === 'number') return (aVal - bVal) * order;
      return String(aVal).localeCompare(String(bVal)) * order;
    });
  }
  return result;
}

export async function getEstablishments(
  filters: Partial<FilterState> = {},
  page = 1,
  perPage = 10
): Promise<PaginatedResponse<Establishment>> {
  await delay(300);
  const filtered = filterEstablishments(establishments, filters);
  const start = (page - 1) * perPage;
  return {
    data: filtered.slice(start, start + perPage),
    meta: { page, perPage, total: filtered.length, totalPages: Math.ceil(filtered.length / perPage) },
  };
}

export async function getEstablishmentById(id: string): Promise<Establishment | null> {
  await delay(200);
  return establishments.find(e => e.id === id) ?? null;
}

export async function getInspections(establishmentId: string): Promise<Inspection[]> {
  await delay(200);
  return inspections[establishmentId] ?? [];
}

export async function getComplaints(establishmentId?: string): Promise<Complaint[]> {
  await delay(250);
  if (establishmentId) return complaints.filter(c => c.establishmentId === establishmentId);
  return complaints;
}

export async function getLabResults(establishmentId: string): Promise<LabResult[]> {
  await delay(200);
  return labResults[establishmentId] ?? [];
}

export async function getAlerts(): Promise<Alert[]> {
  await delay(250);
  return alerts;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await delay(200);
  return dashboardStats;
}

export async function getRiskTrend(): Promise<TrendPoint[]> {
  await delay(150);
  return riskTrend;
}

export async function getComplaintTrend(): Promise<TrendPoint[]> {
  await delay(150);
  return complaintTrend;
}

export async function getRiskDistribution(): Promise<{ label: string; value: number; color: string }[]> {
  await delay(150);
  return riskDistribution;
}

export async function getViolationCategories(): Promise<{ label: string; value: number }[]> {
  await delay(150);
  return violationCategories;
}

export async function getHighRiskEstablishments(): Promise<Establishment[]> {
  await delay(200);
  return establishments.filter(e => e.riskLevel === 'critical' || e.riskLevel === 'high').sort((a, b) => b.riskScore - a.riskScore);
}
