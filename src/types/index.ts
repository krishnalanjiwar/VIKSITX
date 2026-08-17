export type RiskLevel = 'critical' | 'high' | 'medium' | 'low';
export type EstablishmentType = 'restaurant' | 'hotel' | 'bakery' | 'cafe' | 'food-processing' | 'catering' | 'street-food' | 'market' | 'grocery';
export type EstablishmentStatus = 'active' | 'under-review' | 'suspended' | 'closed';
export type InspectionOutcome = 'pass' | 'conditional' | 'violation' | 'critical-violation';
export type AlertStatus = 'new' | 'triaged' | 'assigned' | 'resolved' | 'dismissed';
export type ComplaintStatus = 'new' | 'triaged' | 'investigating' | 'resolved';
export type Severity = 'critical' | 'high' | 'medium' | 'low';

export interface Establishment {
  id: string;
  name: string;
  type: EstablishmentType;
  address: string;
  city: string;
  region: string;
  riskScore: number;
  riskLevel: RiskLevel;
  riskTrend: number[];
  lastInspection: string;
  nextInspection: string | null;
  violationCount: number;
  complaintCount: number;
  status: EstablishmentStatus;
  licenseNumber: string;
  licenseExpiry: string;
  licenseStatus: 'valid' | 'expiring' | 'expired';
  owner: string;
  phone: string;
  latitude: number;
  longitude: number;
  aiRecommendation: string | null;
}

export interface Inspection {
  id: string;
  establishmentId: string;
  date: string;
  inspector: string;
  outcome: InspectionOutcome;
  score: number;
  violations: Violation[];
  notes: string;
  followUpDate: string | null;
}

export interface Violation {
  id: string;
  code: string;
  description: string;
  severity: Severity;
  category: string;
  corrected: boolean;
}

export interface Complaint {
  id: string;
  establishmentId: string;
  establishmentName: string;
  date: string;
  description: string;
  severity: Severity;
  status: ComplaintStatus;
  reporterType: 'citizen' | 'employee' | 'anonymous';
  category: string;
}

export interface LabResult {
  id: string;
  establishmentId: string;
  date: string;
  testType: string;
  sample: string;
  result: 'pass' | 'fail' | 'inconclusive';
  findings: string;
  lab: string;
}

export interface Alert {
  id: string;
  establishmentId: string;
  establishmentName: string;
  severity: Severity;
  title: string;
  description: string;
  trigger: string;
  action: string;
  reasoning: string;
  timestamp: string;
  status: AlertStatus;
  riskScore: number;
}

export interface DashboardStats {
  totalEstablishments: number;
  highRiskCount: number;
  inspectionsScheduled: number;
  activeAlerts: number;
  signalsProcessed: number;
  complianceRate: number;
}

export interface TrendPoint {
  date: string;
  value: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    perPage: number;
    total: number;
    totalPages: number;
  };
}

export interface FilterState {
  search: string;
  riskLevel: RiskLevel | 'all';
  type: EstablishmentType | 'all';
  status: EstablishmentStatus | 'all';
  region: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}
