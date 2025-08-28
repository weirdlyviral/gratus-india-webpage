import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fieldsets: [
    {
      name: 'basic',
      title: 'Basic Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'technical',
      title: 'Technical Specifications',
      options: { collapsible: true, collapsed: true }
    },
    {
      name: 'trust',
      title: 'Trust & Certifications',
      options: { collapsible: true, collapsed: true }
    }
  ],
  fields: [
    // BASIC INFORMATION
    defineField({
      name: 'title',
      title: 'Product Title',
      type: 'string',
      fieldset: 'basic',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      fieldset: 'basic',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Product Category',
      type: 'string',
      fieldset: 'basic',
      options: {
        list: [
          { title: 'Air Conditioner', value: 'air-conditioner' },
          { title: 'Washing Machine', value: 'washing-machine' },
          { title: 'TV', value: 'tv' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Product Description',
      type: 'array',
      fieldset: 'basic',
      of: [{ type: 'block' }],
      description: 'Rich text description of the product'
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'array',
      fieldset: 'basic',
      of: [{ 
        type: 'image', 
        options: { hotspot: true },
        fields: [
          {
            name: 'alt',
            type: 'string',
            title: 'Alt text',
            description: 'Important for SEO and screen readers'
          }
        ]
      }],
      validation: (Rule) => Rule.required().min(1),
      description: 'Upload multiple product images from different angles'
    }),
    defineField({
      name: 'keyFeatures',
      title: 'Key Features',
      type: 'array',
      fieldset: 'basic',
      of: [{ type: 'string' }],
      description: 'Top 3-5 selling points that will appear as highlight badges',
      validation: (Rule) => Rule.max(5)
    }),
    defineField({
      name: 'buyLinks',
      title: 'Purchase Links',
      type: 'array',
      fieldset: 'basic',
      of: [
        defineField({
          name: 'buyLink',
          title: 'Buy Link',
          type: 'object',
          fields: [
            { name: 'label', title: 'Platform Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'url', title: 'Purchase URL', type: 'url', validation: (Rule) => Rule.required() },
          ],
        }),
      ],
      validation: (Rule) => Rule.required().min(1),
    }),

    // TECHNICAL SPECIFICATIONS
    defineField({
      name: 'dimensions',
      title: 'Physical Dimensions',
      type: 'object',
      fieldset: 'technical',
      fields: [
        { name: 'height', title: 'Height', type: 'number' },
        { name: 'width', title: 'Width', type: 'number' },
        { name: 'depth', title: 'Depth', type: 'number' },
        { name: 'weight', title: 'Weight (kg)', type: 'number' },
        { 
          name: 'unit', 
          title: 'Dimension Unit', 
          type: 'string',
          options: {
            list: [
              { title: 'Centimeters (cm)', value: 'cm' },
              { title: 'Inches', value: 'inches' }
            ]
          },
          initialValue: 'cm'
        }
      ]
    }),
    defineField({
      name: 'powerConsumption',
      title: 'Power Consumption',
      type: 'object',
      fieldset: 'technical',
      fields: [
        { name: 'rated', title: 'Rated Power (Watts)', type: 'number' },
        { name: 'maximum', title: 'Maximum Power (Watts)', type: 'number' },
        { name: 'voltage', title: 'Voltage Specification', type: 'string', placeholder: 'e.g., 220-240V, 50Hz' }
      ]
    }),
    defineField({
      name: 'specs',
      title: 'General Specifications',
      type: 'array',
      fieldset: 'technical',
      of: [
        defineField({
          name: 'spec',
          title: 'Specification',
          type: 'object',
          fields: [
            { name: 'key', title: 'Specification Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() },
          ],
        }),
      ],
      description: 'Additional specifications that will be auto-categorized'
    }),
    defineField({
      name: 'performanceSpecs',
      title: 'Performance Specifications',
      type: 'array',
      fieldset: 'technical',
      of: [
        defineField({
          name: 'spec',
          title: 'Performance Spec',
          type: 'object',
          fields: [
            { name: 'key', title: 'Specification Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() },
          ],
        }),
      ],
      description: 'Performance-related specifications (cooling, efficiency, etc.)'
    }),
    defineField({
      name: 'designSpecs',
      title: 'Design Specifications',
      type: 'array',
      fieldset: 'technical',
      of: [
        defineField({
          name: 'spec',
          title: 'Design Spec',
          type: 'object',
          fields: [
            { name: 'key', title: 'Specification Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() },
          ],
        }),
      ],
      description: 'Design and aesthetic specifications'
    }),
    defineField({
      name: 'installationSpecs',
      title: 'Installation Specifications',
      type: 'array',
      fieldset: 'technical',
      of: [
        defineField({
          name: 'spec',
          title: 'Installation Spec',
          type: 'object',
          fields: [
            { name: 'key', title: 'Specification Name', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() },
          ],
        }),
      ],
      description: 'Installation requirements and specifications'
    }),

    // TRUST & CERTIFICATIONS
    defineField({
      name: 'certifications',
      title: 'Certifications & Standards',
      type: 'array',
      fieldset: 'trust',
      of: [
        defineField({
          name: 'certification',
          title: 'Certification',
          type: 'object',
          fields: [
            { name: 'name', title: 'Certification Name', type: 'string', validation: (Rule) => Rule.required() },
            { 
              name: 'region', 
              title: 'Region', 
              type: 'string',
              options: {
                list: [
                  { title: 'India', value: 'India' },
                  { title: 'International', value: 'International' }
                ]
              },
              validation: (Rule) => Rule.required()
            },
            { name: 'logo', title: 'Certification Logo', type: 'image' },
            { name: 'description', title: 'Description', type: 'text' }
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'region',
              media: 'logo'
            }
          }
        })
      ],
      description: 'Regional certifications and quality standards'
    }),
    defineField({
      name: 'warrantyInfo',
      title: 'Warranty Information',
      type: 'object',
      fieldset: 'trust',
      fields: [
        { name: 'period', title: 'Warranty Period', type: 'string', placeholder: 'e.g., 2 Years' },
        { 
          name: 'coverage', 
          title: 'What\'s Covered', 
          type: 'array', 
          of: [{ type: 'string' }],
          description: 'List what the warranty covers'
        },
        { name: 'regional', title: 'India Specific Warranty', type: 'boolean', initialValue: false }
      ]
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'images.0'
    },
    prepare(selection) {
      const {title, subtitle, media} = selection
      return {
        title: title,
        subtitle: subtitle ? subtitle.charAt(0).toUpperCase() + subtitle.slice(1).replace('-', ' ') : 'Product',
        media: media
      }
    }
  }
}) 