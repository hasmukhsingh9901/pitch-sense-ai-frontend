// Mock data for the startup platform

export interface Startup {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage: string;
  logo?: string;
  foundedYear: number;
  team: TeamMember[];
  product: ProductInfo;
  traction: TractionInfo;
  financials: FinancialInfo;
  risks: RiskInfo[];
  lastUpdated: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  linkedIn?: string;
  photo?: string;
}

export interface ProductInfo {
  description: string;
  features: string[];
  marketSize: string;
  targetMarket: string;
  competitiveAdvantage: string;
}

export interface TractionInfo {
  users: string;
  revenue: string;
  growth: string;
  partnerships: string[];
  milestones: Milestone[];
}

export interface Milestone {
  date: string;
  title: string;
  description: string;
}

export interface FinancialInfo {
  currentRunway: string;
  burnRate: string;
  previousRounds: FundingRound[];
  seeking: string;
  valuation: string;
}

export interface FundingRound {
  round: string;
  amount: string;
  date: string;
  investors: string[];
}

export interface RiskInfo {
  type: 'market' | 'technical' | 'regulatory' | 'competitive' | 'team';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface PitchDeck {
  id: string;
  startupId: string;
  fileName: string;
  uploadDate: string;
  status: 'analyzing' | 'completed' | 'failed';
  aiSummary?: string;
  confidence: number;
}

export const mockStartups: Startup[] = [
  {
    id: "1",
    name: "EcoTech Solutions",
    description: "AI-powered waste management platform for smart cities",
    industry: "CleanTech",
    stage: "Series A",
    foundedYear: 2022,
    lastUpdated: "2024-09-10",
    team: [
      {
        id: "1",
        name: "Sarah Chen",
        role: "CEO & Co-founder",
        experience: "Former Tesla engineer, 8 years in clean energy"
      },
      {
        id: "2",
        name: "Marcus Johnson",
        role: "CTO & Co-founder", 
        experience: "Ex-Google ML engineer, PhD in Computer Science"
      }
    ],
    product: {
      description: "Smart waste bins with AI-powered route optimization for collection trucks",
      features: ["Real-time fill sensors", "Route optimization", "Predictive maintenance", "Carbon footprint tracking"],
      marketSize: "$74.4B global waste management market",
      targetMarket: "Municipal governments and waste management companies",
      competitiveAdvantage: "Patent-pending AI algorithm reduces collection costs by 35%"
    },
    traction: {
      users: "12 cities across North America",
      revenue: "$2.4M ARR",
      growth: "40% MoM revenue growth",
      partnerships: ["San Francisco Department of Environment", "Waste Management Inc.", "Republic Services"],
      milestones: [
        {
          date: "2024-08",
          title: "Series A Funding",
          description: "Raised $15M led by Kleiner Perkins"
        },
        {
          date: "2024-06", 
          title: "Major Partnership",
          description: "Signed 5-year contract with San Francisco"
        }
      ]
    },
    financials: {
      currentRunway: "36 months",
      burnRate: "$400K/month",
      seeking: "$25M Series B",
      valuation: "$120M",
      previousRounds: [
        {
          round: "Series A",
          amount: "$15M",
          date: "2024-08",
          investors: ["Kleiner Perkins", "Founders Fund", "GV"]
        },
        {
          round: "Seed",
          amount: "$3.5M", 
          date: "2023-02",
          investors: ["Y Combinator", "Sequoia Scout Fund"]
        }
      ]
    },
    risks: [
      {
        type: "market",
        title: "Municipal Budget Constraints",
        description: "Cities may delay technology adoption due to budget limitations",
        severity: "medium"
      },
      {
        type: "competitive",
        title: "Big Tech Entry",
        description: "Amazon and Google could enter the market with similar solutions",
        severity: "high"
      }
    ]
  },
  {
    id: "2", 
    name: "MindFlow AI",
    description: "Mental health platform using AI for personalized therapy",
    industry: "HealthTech",
    stage: "Seed",
    foundedYear: 2023,
    lastUpdated: "2024-09-09",
    team: [
      {
        id: "3",
        name: "Dr. Emily Rodriguez",
        role: "CEO & Founder",
        experience: "Clinical psychologist, 12 years at Stanford Medical"
      },
      {
        id: "4",
        name: "Alex Kim",
        role: "Head of Engineering",
        experience: "Former Uber AI team, MS in Machine Learning"
      }
    ],
    product: {
      description: "AI-powered mental health companion providing 24/7 support and therapy recommendations",
      features: ["Mood tracking", "AI therapy sessions", "Crisis intervention", "Provider matching"],
      marketSize: "$4.2B digital mental health market",
      targetMarket: "Millennials and Gen Z seeking accessible mental health care",
      competitiveAdvantage: "Proprietary NLP model trained on therapy transcripts"
    },
    traction: {
      users: "50,000+ active users",
      revenue: "$180K ARR",
      growth: "25% MoM user growth",
      partnerships: ["Kaiser Permanente pilot", "UCSF research collaboration"],
      milestones: [
        {
          date: "2024-07",
          title: "FDA Breakthrough Designation",
          description: "Received FDA breakthrough device designation for AI therapy tool"
        },
        {
          date: "2024-05",
          title: "Clinical Trial Results",
          description: "Published positive results in Journal of Medical AI"
        }
      ]
    },
    financials: {
      currentRunway: "18 months",
      burnRate: "$200K/month",
      seeking: "$8M Series A",
      valuation: "$45M",
      previousRounds: [
        {
          round: "Seed",
          amount: "$3M",
          date: "2024-01",
          investors: ["Andreessen Horowitz", "General Catalyst", "Founders Fund"]
        }
      ]
    },
    risks: [
      {
        type: "regulatory",
        title: "Healthcare Regulations",
        description: "Complex FDA approval process could delay product launch",
        severity: "high"
      },
      {
        type: "technical",
        title: "AI Safety Concerns",
        description: "Mental health AI requires extremely high accuracy to avoid harm",
        severity: "high"
      }
    ]
  }
];

export const mockPitchDecks: PitchDeck[] = [
  {
    id: "1",
    startupId: "1",
    fileName: "EcoTech_Series_A_Deck.pdf",
    uploadDate: "2024-09-10",
    status: "completed",
    aiSummary: "Strong technical team with proven traction in municipal contracts. Revenue model is validated with $2.4M ARR. Main concerns: market timing and competitive moat sustainability.",
    confidence: 87
  },
  {
    id: "2", 
    startupId: "2",
    fileName: "MindFlow_Seed_Pitch.pptx",
    uploadDate: "2024-09-09",
    status: "completed", 
    aiSummary: "Compelling market opportunity in digital mental health. FDA breakthrough designation is a significant competitive advantage. Risk: regulatory approval timeline uncertainty.",
    confidence: 92
  },
  {
    id: "3",
    startupId: "1",
    fileName: "EcoTech_Financial_Model.xlsx",
    uploadDate: "2024-09-08",
    status: "analyzing",
    confidence: 0
  }
];
