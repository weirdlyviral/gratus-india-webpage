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
}

export interface BuyLink {
  _key: string;
  label: string;
  url: string;
}

export interface Hero {
  _id: string;
  headline: string;
  subheadline?: string;
  backgroundImage?: SanityImage;
}

export interface SiteSettings {
  _id: string;
  siteTitle: string;
  logo?: SanityImage & { alt?: string };
  footerText: string;
  contactInfo?: string;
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