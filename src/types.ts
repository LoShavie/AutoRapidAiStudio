export type ServiceCategory = 'rapida' | 'general' | 'diagnosis' | 'itv' | 'neumaticos';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  includes: string[];
  popular?: boolean;
}

export interface ContactFormData {
  id: string;
  name: string;
  phone: string;
  email?: string;
  vehicle: string;
  serviceType: string;
  message: string;
  preferredDate?: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  service: string;
  vehicle?: string;
  verified: boolean;
}

