export type SourceType = 'Upwork' | 'Fiverr' | 'Freelancer' | 'PeoplePerHour' | 'Contra' | 'LinkedIn' | 'Product Hunt' | 'Indie Hackers' | 'Reddit' | 'Google Trends';

export type IncomeClassification = 'Diamante' | 'Oro' | 'Plata' | 'Bronce' | 'Evitar';

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  source: SourceType;
  niche: string;
  category: string;
  monthlyIncomePotential: number; // in USD
  competence: 'Alta' | 'Media' | 'Baja';
  scalability: 'Alta' | 'Media' | 'Baja';
  timeToMonetizeDays: number;
  investmentRequired: number; // in USD
  riskLevel: 'Alto' | 'Medio' | 'Bajo';
  revenueScore: number; // 0 - 1000
  classification: IncomeClassification;
  createdDate: string;
  tags: string[];
  status: 'unexplored' | 'active' | 'archived';
  isLatamTargeted?: boolean;
  latamCountry?: string;
}

export interface Trend {
  id: string;
  title: string;
  summary: string;
  source: 'Google Trends' | 'Reddit' | 'Product Hunt' | 'LinkedIn' | 'Tech News';
  growthRate: number; // e.g. 145 (representing +145%)
  financialPotential: number; // 1-100 score
  easeOfEntry: 'Fácil' | 'Moderado' | 'Difícil';
  topKeywords: string[];
  relatedNiches: string[];
  growthTrendData: { date: string; value: number }[];
  isLatamRelevant?: boolean;
}

export interface Lead {
  id: string;
  businessName: string;
  sector: string;
  country: string;
  contactName: string;
  email: string;
  whatsapp: string;
  phone: string;
  webStatus: 'Sin Web' | 'Web Obsoleta' | 'Sin Chatbot' | 'Sin SEO' | 'Sin Automatizaciones';
  detectedProblem: string;
  proposedSolution: string;
  estimatedRevenueOpportunityUSD: number;
  score: number; // 0-100
  currentStatus: 'Identificado' | 'Prospectado' | 'Cerrado' | 'Archivado';
  currency: string; // e.g. 'MXN', 'COP', 'DOP'
  localRevenueOpportunity: number;
  generatedMaterials?: {
    pitchEmail?: string;
    linkedinMessage?: string;
    commercialProposal?: string;
    freeAudit?: string;
    presentationOutline?: string;
  };
}

export interface BusinessBuilderArtifact {
  id: string;
  title: string;
  type: 'landing_page' | 'blog_post' | 'lead_magnet' | 'ebook' | 'one_page_site';
  parentLeadId?: string;
  nicheOrTopic: string;
  isCustomizedForLead?: boolean;
  leadName?: string;
  contentHtml: string;
  markdownContent?: string;
  ebookPages?: { title: string; content: string }[];
  status: 'Borrador' | 'Publicado';
  createdAt: string;
}

export interface SaaSProgram {
  id: string;
  saasName: string;
  description: string;
  websiteUrl: string;
  commissionPercentage: number;
  recurrence: 'Mensual' | 'Un Pago';
  avgConversionRate: number; // e.g. 3.2 (representing 3.2%)
  trackingLink: string;
  niche: string;
  promotionalContent: {
    socialPosts: string[];
    emailBlast: string;
    pitchScript: string;
  };
}

export interface MicroSaaS {
  id: string;
  ideaName: string;
  painPoint: string;
  solutionDescription: string;
  targetAudience: string;
  recommendedPriceUSD: number;
  mvpFeatures: string[];
  marketingChannels: string[];
  revenuePotentialUSD: number;
}

export interface DailyCoachTip {
  bestOpportunityId?: string;
  bestOpportunityTitle: string;
  bestNiche: string;
  recommendedAction: string;
  estimatedRisk: 'Bajo' | 'Medio' | 'Alto';
  expectedROI: string; // e.g. '400%' or 'Alta'
  coachThoughts: string;
}

export interface AgentLog {
  timestamp: string;
  message: string;
  level: 'info' | 'success' | 'warn';
}

export interface AutonomousAgent {
  id: string;
  name: string;
  role: string;
  status: 'Inactivo' | 'Trabajando' | 'Completado';
  progress: number;
  logs: AgentLog[];
  lastRun: string;
}

export interface RevenueEvent {
  id: string;
  date: string;
  type: 'venta_directa' | 'afiliacion' | 'lead_refered' | 'servicio_ia';
  amountUSD: number;
  description: string;
  leadName?: string;
}
