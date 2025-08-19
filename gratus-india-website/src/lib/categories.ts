export const productCategories = {
  'air-conditioner': { 
    label: 'Air Conditioners', 
    available: true,
    href: '/products/category/air-conditioner',
    description: 'Premium air conditioning solutions for every space'
  },
  'washing-machine': { 
    label: 'Washing Machines', 
    available: false,
    comingSoonText: 'Coming Q2 2025',
    description: 'Advanced washing technology for superior fabric care'
  },
  'tv': { 
    label: 'TVs', 
    available: false,
    comingSoonText: 'Coming Q3 2025',
    description: 'Next-generation entertainment displays'
  }
} as const;

export type CategoryKey = keyof typeof productCategories;