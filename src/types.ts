export interface MarketingService {
  id: string;
  title: string;
  iconName: string;
  description: string;
  details: string[];
  metric?: string;
  badge?: string;
}

export interface AuditInput {
  domain: string;
  industry: string;
  budget: string;
  primaryChallenge: string;
  adsChannels: string[];
}

export interface ROIInput {
  monthlyBudget: number; // in millions of VND, e.g., 20
  avgCPC: number; // in VND, e.g., 3000
  conversionRate: number; // in %, e.g., 2.5
  avgOrderValue: number; // in VND, e.g., 500000
}

export interface ROIResult {
  expectedClicks: number;
  expectedLeads: number; // clicks * conversionRate / 100
  expectedSales: number; // leads * closeRate (assumed 50%)
  expectedRevenue: number; // expectedSales * avgOrderValue
  netProfit: number; // expectedRevenue - monthlyBudget
  expectedROI: number; // (netProfit / monthlyBudget) * 100
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  growthMetric: string;
  avatarUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
