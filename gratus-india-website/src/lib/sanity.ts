import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
})

export const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN_WRITE
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Common GROQ queries
export const queries = {
  products: `*[_type == "product"] | order(_createdAt desc) {
    _id,
    title,
    category,
    description,
    images,
    specs,
    buyLinks,
    keyFeatures,
    slug
  }`,
  
  productsByCategory: `*[_type == "product" && category == $category] | order(_createdAt desc) {
    _id,
    title,
    category,
    description,
    images,
    specs,
    buyLinks,
    slug
  }`,
  
  productBySlug: `*[_type == "product" && slug.current == $slug][0] {
    _id,
    title,
    category,
    description,
    images,
    specs,
    buyLinks,
    keyFeatures,
    certifications,
    dimensions,
    powerConsumption,
    performanceSpecs,
    designSpecs,
    installationSpecs,
    warrantyInfo,
    slug
  }`,
  
  hero: `*[_type == "hero"][0] {
    _id,
    slides[] {
      _key,
      headline,
      subheadline,
      backgroundImage,
      overlayOpacity,
      textPosition,
      primaryButton {
        text,
        link
      },
      secondaryButton {
        text,
        link
      }
    },
    autoScrollEnabled,
    autoScrollInterval,
    showIndicators,
    showNavigation
  }`,
  
  siteSettings: `*[_type == "siteSettings"][0] {
    _id,
    siteTitle,
    logo {
      ...,
      alt
    },
    footerText,
    contactInfo,
    companyStats,
    heritage,
    emails,
    phoneNumbers,
    businessHours,
    trustMessages,
    marketingCopy
  }`,
  
  whereToBuy: `*[_type == "whereToBuy"][0] {
    _id,
    marketplaces
  }`,
  
  pageContent: `*[_type == "pageContent" && slug.current == $slug][0] {
    _id,
    title,
    content,
    slug
  }`,
  
  notFound: `*[_type == "notFound"][0] {
    _id,
    message,
    image
  }`
}