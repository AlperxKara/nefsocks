export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  colors: string[];
  materials: string[];
  features: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

export interface SiteImage {
  id: string;
  name: string;
  type: 'logo' | 'hero' | 'banner' | 'background' | 'icon' | 'home_hero' | 'home_showcase' | 'about_hero' | 'about_showcase' | 'production_hero' | 'production_showcase' | 'contact_hero';
  url: string;
  alt: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ImageUploadData {
  file: File;
  type: SiteImage['type'];
  name: string;
  alt: string;
  description?: string;
}

export interface SiteContentEntry {
  id: string;
  key: string; // e.g., 'home.heroTitle', 'about.section1Description'
  value: string;
  note?: string; // optional admin note or description for the key
  updatedAt: Date;
  createdAt: Date;
}