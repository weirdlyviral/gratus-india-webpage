# Gratus India Website

A modern, responsive e-commerce website for Gratus India's household appliances, built with Next.js 15 and Sanity CMS.

## 🏢 About

Gratus India is expanding its proven UAE market success to India, offering premium household appliances with 15+ years of experience. The website serves both B2C customers and B2B dealer partnerships.

## 🚀 Tech Stack

### Frontend
- **Next.js 15.4.2** with App Router and React 19.1.0
- **TypeScript** for type safety
- **Tailwind CSS 4.1.11** for styling
- **Framer Motion 12.23.6** for animations
- **shadcn/ui + Radix UI** for components
- **Lucide React** for icons

### Content Management
- **Sanity CMS** for headless content management
- **@portabletext/react** for rich text rendering
- **GROQ** queries for optimized data fetching

### Development Tools
- **ESLint** with Next.js configuration
- **Turbopack** for fast development builds
- **PostCSS** for CSS processing

## 📁 Project Structure

```
gratus-india-website/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (pages)/           # Route groups
│   │   │   ├── about/         # About page
│   │   │   ├── contact/       # Contact page
│   │   │   ├── dealers/       # B2B information
│   │   │   ├── privacy/       # Privacy policy
│   │   │   ├── terms/         # Terms of service
│   │   │   └── where-to-buy/  # Marketplace listings
│   │   ├── products/          # Product catalog
│   │   │   ├── [id]/         # Dynamic product pages
│   │   │   └── page.tsx      # Product listing
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Homepage
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   ├── navbar.tsx        # Animated navigation
│   │   ├── footer.tsx        # Site footer
│   │   ├── product-card.tsx  # Product display
│   │   ├── product-carousel.tsx # Image carousel
│   │   └── portable-text.tsx # Rich text renderer
│   ├── lib/
│   │   ├── sanity.ts         # Sanity configuration
│   │   └── utils.ts          # Utility functions
│   └── types/
│       ├── index.ts          # Main interfaces
│       └── sanity.ts         # Sanity types
│
├── studio-gratus-india/       # Sanity Studio (separate workspace)
│   └── schemaTypes/
│       ├── product.ts        # Product schema
│       ├── hero.ts          # Homepage content
│       ├── siteSettings.ts  # Global settings
│       └── ...              # Additional schemas
│
└── Configuration files...
```

## ✨ Key Features

### Homepage
- 🎯 Dynamic hero section with animated text
- 🏆 Company highlights (15 years experience, quality assurance)
- 🤝 B2B dealer partnership program
- 📱 Featured products with call-to-actions

### Product Catalog
- 📊 Responsive grid layout
- 🖼️ Amazon-style image carousel with thumbnails
- 📋 Detailed specifications
- 🛒 Direct purchase links to marketplaces

### Navigation & UX
- 🎨 Animated navigation with smooth pill hover effects
- 📱 Mobile-responsive slide-out navigation
- ⚡ Smooth transitions and micro-interactions
- 🔍 SEO-optimized with dynamic metadata

### Content Management
- 📝 Fully dynamic content via Sanity CMS
- 🖼️ Optimized image delivery with Sanity CDN
- ✨ Rich text support with PortableText
- 🔧 Real-time content updates

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm

### Environment Variables
Create a `.env.local` file with the following variables:

```bash
# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=sp9deqz2
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_read_token_here
SANITY_API_TOKEN_WRITE=your_sanity_write_token_here

# Email Configuration (Resend)
RESEND_API_KEY=your_resend_api_key_here

# Email Addresses
EMAIL_FROM=GRATUS INDIA <onboarding@resend.dev>
ADMIN_EMAIL=your_admin_email@example.com
REPLY_TO_EMAIL=info@gratusworld.com
```

**⚠️ Important for Production Deployment:**
- The `.env.local` file is gitignored for security
- **You must manually add these environment variables to your deployment platform (Vercel, Netlify, etc.)**
- Missing environment variables will cause build failures, especially for the dealer application feature
- Ensure all email-related variables are set for the dealer application system to work properly

### Development Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd gratus-india-website
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Access the application**
- Website: [http://localhost:3000](http://localhost:3000)
- Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio) (if configured)

### Sanity Studio Setup

1. **Navigate to studio directory**
```bash
cd studio-gratus-india
```

2. **Install and run studio**
```bash
npm install
npm run dev
```

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint checks

## 🏗️ Architecture Decisions

### Performance Optimization
- **Server-Side Rendering** for SEO and initial load speed
- **Static Generation** for product pages
- **Image optimization** with Next.js Image + Sanity CDN
- **Turbopack** for faster development builds

### Type Safety
- **Comprehensive TypeScript** interfaces
- **Sanity schema types** with proper typing
- **Type-safe GROQ** query results

### Component Design
- **shadcn/ui** for consistent, accessible components
- **Custom animations** with Framer Motion
- **Responsive design** patterns throughout
- **Modular architecture** for maintainability

### Content Strategy
- **Headless CMS** for content flexibility
- **Rich text support** for marketing content
- **Multi-image galleries** for products
- **SEO-optimized** content structure

## 🎨 Design System

### Colors
```css
:root {
  --primary: 221.2 83.2% 53.3%;      /* Blue primary */
  --secondary: 210 40% 96%;          /* Light gray */
  --accent: 210 40% 96%;             /* Accent color */
  --background: 0 0% 100%;           /* White background */
  --foreground: 222.2 84% 4.9%;     /* Dark text */
  /* Dark mode variants available */
}
```

### Typography
- **Font**: Geist (optimized by Next.js)
- **Scale**: Tailwind's default type scale
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Buttons**: Primary, secondary, ghost, outline variants
- **Cards**: Elevation-based design with hover states
- **Navigation**: Animated pills with smooth transitions
- **Carousel**: Thumbnail-based image navigation

## 🔧 Customization

### Adding New Pages
1. Create page in `src/app/(pages)/new-page/page.tsx`
2. Add navigation link to `src/components/navbar.tsx`
3. Update footer links in `src/components/footer.tsx`

### Modifying Product Schema
1. Edit `studio-gratus-india/schemaTypes/product.ts`
2. Deploy Sanity Studio changes
3. Update TypeScript interfaces in `src/types/`

### Styling Changes
- **Global styles**: Edit `src/app/globals.css`
- **Component styles**: Use Tailwind classes
- **Design tokens**: Update CSS custom properties

## 📚 Content Management

### Sanity Studio
- **Project ID**: `sp9deqz2`
- **Dataset**: `production`
- **Access**: [studio-gratus-india.sanity.studio](https://studio-gratus-india.sanity.studio)

### Content Types
- **Products**: Full product catalog with images and specs
- **Hero Content**: Homepage dynamic content
- **Site Settings**: Global configuration
- **Page Content**: Dynamic pages (About, Terms, etc.)
- **Where to Buy**: Marketplace listings

## 🚀 Deployment

### Vercel (Recommended)
1. Connect GitHub repository to Vercel
2. **Add environment variables in Vercel dashboard:**
   - Go to Project Settings → Environment Variables
   - Add each variable from your `.env.local` file
   - Set environment for Production, Preview, and Development
3. Deploy automatically on push to main branch

**Required Environment Variables for Vercel:**
```
NEXT_PUBLIC_SANITY_PROJECT_ID
NEXT_PUBLIC_SANITY_DATASET
SANITY_API_TOKEN
SANITY_API_TOKEN_WRITE
RESEND_API_KEY
EMAIL_FROM
ADMIN_EMAIL
REPLY_TO_EMAIL
```

### Other Platforms
- Ensure Node.js 18+ support
- Configure ALL environment variables from `.env.local`
- Run `npm run build && npm run start`

**⚠️ Common Deployment Issue:**
- **Missing API Key Error**: If you see "Missing API key. Pass it to the constructor" during build, it means the `RESEND_API_KEY` environment variable is not set in your deployment platform
- **Solution**: Add the missing environment variable to your deployment platform's settings

## 🔍 SEO & Analytics

### Built-in SEO
- **Dynamic metadata** from Sanity content
- **Structured data** for products
- **Optimized images** with alt text
- **Semantic HTML** structure

### Analytics Setup
Add your preferred analytics service:
- Google Analytics 4
- Facebook Pixel
- Custom tracking solutions

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is proprietary software for Gratus India.

## 🏆 Business Context

**Market Position**: Premium household appliances with UAE market credibility
**Target Audience**: Indian consumers and B2B dealers
**Value Proposition**: Quality, reliability, and established international presence

---

**Built with ❤️ for Gratus India's expansion into the Indian market**

## 📞 Support

For technical issues or questions:
- Check existing GitHub issues
- Create new issue with detailed description
- Include browser/device information for bugs

---

*Last updated: January 2025*