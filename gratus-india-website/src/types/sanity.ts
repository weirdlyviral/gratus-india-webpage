import { PortableTextBlock } from '@portabletext/types';

// Sanity document types
export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface Product {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  category: 'air-conditioner' | 'washing-machine' | 'tv';
  description?: PortableTextBlock[];
  images: SanityImage[];
  specs: Array<{
    _key: string;
    key: string;
    value: string;
  }>;
  buyLinks: BuyLink[];
  
  // Enhanced Features
  keyFeatures?: string[]; // Top selling points
  
  // Certifications & Trust
  certifications?: Array<{
    name: string;
    region: 'India' | 'International';
    logo?: SanityImage;
    description?: string;
  }>;
  
  // Physical Specifications
  dimensions?: {
    height: number;
    width: number;
    depth: number;
    unit: 'mm' | 'inches';
  };
  powerConsumption?: {
    rated: number; // watts
    maximum: number; // watts
    voltage: string; // e.g., "220-240V, 50Hz"
  };
  
  // Enhanced Specifications (grouped)
  performanceSpecs?: Array<{
    _key: string;
    key: string;
    value: string;
  }>;
  designSpecs?: Array<{
    _key: string;
    key: string;
    value: string;
  }>;
  installationSpecs?: Array<{
    _key: string;
    key: string;
    value: string;
  }>;
  
  // Authority & Trust
  warrantyInfo?: {
    period: string;
    coverage: string[];
    regional?: boolean; // India specific warranty
  };
}

export interface BuyLink {
  _key: string;
  label: string;
  url: string;
}

export interface HeroSlide {
  _key: string;
  headline?: string;
  subheadline?: string;
  backgroundImage: SanityImage;
  overlayOpacity?: number;
  textPosition?: 'center' | 'left' | 'right';
  primaryButton?: {
    text: string;
    link: string;
  };
  secondaryButton?: {
    text: string;
    link: string;
  };
}

export interface Hero {
  _id: string;
  slides: HeroSlide[];
  autoScrollEnabled?: boolean;
  autoScrollInterval?: number;
  showIndicators?: boolean;
  showNavigation?: boolean;
}

export interface SiteSettings {
  _id: string;
  siteTitle: string;
  logo?: SanityImage & { alt?: string };
  footerText: string;
  contactInfo?: string;
  companyStats?: {
    yearsInBusiness: number;
    happyCustomers: string;
    projectsCompleted: string;
    supportHours: string;
  };
  heritage?: {
    uaeYears: number;
    establishedYear: number;
    tagline: string;
    keyAchievements: string[];
  };
  emails?: {
    main: string;
    sales?: string;
    support?: string;
    info?: string;
  };
  phoneNumbers?: {
    main: string;
    sales?: string;
    support?: string;
    whatsapp?: string;
  };
  businessHours?: {
    weekdays: string;
    weekends: string;
    responseTime: string;
  };
  trustMessages?: {
    mainTagline: string;
    qualityPromise: string;
    servicePromise: string;
    trustPoints: string[];
  };
  marketingCopy?: {
    heroSubtitle: string;
    whyChooseUs: string;
    bulkOrderHeading: string;
    individualPurchaseHeading: string;
  };
}

export interface WhereToBuy {
  _id: string;
  marketplaces: MarketPlace[];
}

export interface MarketPlace {
  _key: string;
  label: string;
  url: string;
  logo?: SanityImage;
  qr?: SanityImage;
}

export interface PageContent {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  content?: PortableTextBlock[];
}

export interface NotFound {
  _id: string;
  message: string;
  image?: SanityImage;
}