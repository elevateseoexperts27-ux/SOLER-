export interface CompanyInfo {
  name: string;
  tagline: string;
  rating: number;
  reviewCount: number;
  phone: string;
  phoneFormatted: string;
  address: string;
  serviceAreas: string[];
  servicesSummary: string[];
  usps: string[];
  whatsappUrl: string;
  facebookUrl: string;
  websiteUrl: string;
  mapEmbedUrl: string;
}

export interface TrustStat {
  id: string;
  label: string;
  value: string;
  iconName: string;
}

export interface BenefitCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  detailedDesc: string;
  features: string[];
  imageUrl: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
  duration: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  capacity: string;
  imageUrl: string;
  category: 'residential' | 'commercial' | 'hybrid';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}
