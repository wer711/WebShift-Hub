
export interface NavLink {
  name: string;
  href: string;
}

export interface SiteForSale {
  id: number;
  name: string;
  imageUrl: string;
  price: number;
  monthlyIncome: number;
  visitors: number;
}

export interface Testimonial {
  id: number;
  name: string;
  service: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InvestmentOpportunity {
    id: number;
    name: string;
    amountRequired: number;
    expectedReturn: string;
    investmentPeriod: string;
    status: 'جديد' | 'قيد التنفيذ';
}

export interface DashboardProject {
    id: string;
    name: string;
    serviceType: string;
    status: 'قيد التنفيذ' | 'مكتمل' | 'قيد المراجعة' | 'ملغي';
    date: string;
    amount: number;
}

export interface DashboardUser {
    name: string;
    type: 'client' | 'freelancer' | 'investor';
    email: string;
    avatarUrl: string;
}
