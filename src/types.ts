export type Language = 'es' | 'en' | 'ca';

export type Theme = 'light' | 'dark';

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  decided: boolean;
}

export interface UserPreferences {
  theme: Theme;
  language: Language;
  cookies: CookiePreferences;
  updatedAt?: string;
}

export interface ContactSubmission {
  nombre: string;
  email: string;
  telefono?: string;
  distrito?: string;
  tipoEscombro?: string;
  mensaje: string;
  aceptaPrivacidad: boolean;
  aceptaComercial: boolean;
}

export interface QuoteRequest {
  volumeM3: number;
  floorLevel: number;
  hasElevator: boolean;
  wasteType: 'escombros' | 'muebles' | 'metal' | 'pesado';
  urgency: 'normal' | 'urgente' | 'immediato';
}

export interface ServiceCardItem {
  id: string;
  title: string;
  image: string;
  bullets: string[];
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string[];
}
