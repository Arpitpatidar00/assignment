// ─── Data Model Interfaces ───

export interface Transaction {
  id: number;
  amount: string;
  type: "positive" | "negative";
  date: string;
  from: string;
  category: string;
}

export interface Solution {
  id: number;
  title: string;
  description: string;
  icon: string;
  tag?: string;
  dimTitle?: boolean;
}

export interface ComplianceFeature {
  title: string;
  description: string;
  bullets: string[];
}

export interface BlogPost {
  id: number;
  category: string;
  title: string;
  author: string;
  date: string;
  featured: boolean;
}

export interface CaseStudyCard {
  id: number;
  title: string;
  company: string;
}

export interface CaseStudy {
  id: number;
  category: string;
  title: string;
  description?: string;
  companyLogo?: string;
  small?: boolean;
  featured?: boolean;
}

export interface FooterAddress {
  city: string;
  address: string;
}

// ─── Component Prop Interfaces ───

export interface NavItem {
  label: string;
  hasDropdown: boolean;
}

export interface MarqueeItem {
  brand: string;
  text: string;
  emoji: string;
  suffix: string;
}
