import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fieldsets: [
    {
      name: 'basic',
      title: 'Basic Site Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'company',
      title: 'Company Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'contact',
      title: 'Contact Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'messaging',
      title: 'Marketing & Messaging',
      options: { collapsible: true, collapsed: true }
    }
  ],
  fields: [
    // BASIC SITE INFORMATION
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      fieldset: 'basic',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Site Logo',
      type: 'image',
      fieldset: 'basic',
      description: 'Upload your site logo (recommended: 240x80px, PNG format)',
      options: {
        hotspot: false,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
          description: 'Important for SEO and accessibility.',
          validation: (Rule) => Rule.required(),
        }
      ],
    }),
    defineField({
      name: 'footerText',
      title: 'Footer Text',
      type: 'string',
      fieldset: 'basic',
      validation: (Rule) => Rule.required(),
    }),

    // COMPANY INFORMATION
    defineField({
      name: 'companyStats',
      title: 'Company Statistics',
      type: 'object',
      fieldset: 'company',
      fields: [
        { name: 'yearsInBusiness', title: 'Years in Business', type: 'number', validation: (Rule) => Rule.required() },
        { name: 'happyCustomers', title: 'Happy Customers Count', type: 'string', placeholder: 'e.g., 1M+' },
        { name: 'projectsCompleted', title: 'Projects Completed', type: 'string', placeholder: 'e.g., 500+' },
        { name: 'supportHours', title: 'Support Hours', type: 'string', placeholder: 'e.g., 24/7' }
      ],
      description: 'Company statistics displayed throughout the site'
    }),
    defineField({
      name: 'heritage',
      title: 'Company Heritage',
      type: 'object',
      fieldset: 'company',
      fields: [
        { name: 'uaeYears', title: 'Years in UAE Market', type: 'number', validation: (Rule) => Rule.required() },
        { name: 'establishedYear', title: 'Established Year', type: 'number', placeholder: 'e.g., 2009' },
        { name: 'tagline', title: 'Heritage Tagline', type: 'string', placeholder: 'e.g., Proven Excellence from UAE to India' },
        { 
          name: 'keyAchievements', 
          title: 'Key Heritage Points', 
          type: 'array', 
          of: [{ type: 'string' }],
          description: 'Key points about UAE market success'
        }
      ],
      description: 'UAE heritage information for credibility in Indian market'
    }),

    // CONTACT INFORMATION
    defineField({
      name: 'contactInfo',
      title: 'Basic Contact Info',
      type: 'string',
      fieldset: 'contact',
    }),
    defineField({
      name: 'emails',
      title: 'Email Addresses',
      type: 'object',
      fieldset: 'contact',
      fields: [
        { name: 'main', title: 'Main Contact Email', type: 'email', validation: (Rule) => Rule.required() },
        { name: 'sales', title: 'Sales Email', type: 'email' },
        { name: 'support', title: 'Support Email', type: 'email' },
        { name: 'info', title: 'General Info Email', type: 'email' }
      ],
      description: 'Email addresses for different departments'
    }),
    defineField({
      name: 'phoneNumbers',
      title: 'Phone Numbers',
      type: 'object',
      fieldset: 'contact',
      fields: [
        { name: 'main', title: 'Main Contact Number', type: 'string', validation: (Rule) => Rule.required() },
        { name: 'sales', title: 'Sales Hotline', type: 'string' },
        { name: 'support', title: 'Support Number', type: 'string' },
        { name: 'whatsapp', title: 'WhatsApp Number', type: 'string' }
      ],
      description: 'Phone numbers for different purposes'
    }),
    defineField({
      name: 'businessHours',
      title: 'Business Hours',
      type: 'object',
      fieldset: 'contact',
      fields: [
        { name: 'weekdays', title: 'Weekdays', type: 'string', placeholder: 'e.g., 9 AM - 6 PM' },
        { name: 'weekends', title: 'Weekends', type: 'string', placeholder: 'e.g., 10 AM - 4 PM' },
        { name: 'responseTime', title: 'Response Time', type: 'string', placeholder: 'e.g., Within 24 hours' }
      ]
    }),

    // MARKETING & MESSAGING
    defineField({
      name: 'trustMessages',
      title: 'Trust & Credibility Messages',
      type: 'object',
      fieldset: 'messaging',
      fields: [
        { name: 'mainTagline', title: 'Main Company Tagline', type: 'string' },
        { name: 'qualityPromise', title: 'Quality Promise', type: 'string' },
        { name: 'servicePromise', title: 'Service Promise', type: 'string' },
        { 
          name: 'trustPoints', 
          title: 'Trust Points', 
          type: 'array', 
          of: [{ type: 'string' }],
          description: 'Key trust building points'
        }
      ]
    }),
    defineField({
      name: 'marketingCopy',
      title: 'Marketing Copy',
      type: 'object',
      fieldset: 'messaging',
      fields: [
        { name: 'heroSubtitle', title: 'Hero Section Subtitle', type: 'string' },
        { name: 'whyChooseUs', title: 'Why Choose Us Heading', type: 'string' },
        { name: 'bulkOrderHeading', title: 'Bulk Order Section Heading', type: 'string' },
        { name: 'individualPurchaseHeading', title: 'Individual Purchase Heading', type: 'string' }
      ]
    })
  ],
}); 