import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'dealerApplication',
  title: 'Dealer Application',
  type: 'document',
  fieldsets: [
    {
      name: 'personal',
      title: 'Personal Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'business',
      title: 'Business Information',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'location',
      title: 'Location Details',
      options: { collapsible: true, collapsed: false }
    },
    {
      name: 'meta',
      title: 'Application Metadata',
      options: { collapsible: true, collapsed: true }
    }
  ],
  fields: [
    // Application Management
    defineField({
      name: 'applicationId',
      title: 'Application ID',
      type: 'string',
      readOnly: true,
      validation: (Rule) => Rule.required(),
      description: 'Unique application identifier (auto-generated)'
    }),
    defineField({
      name: 'status',
      title: 'Application Status',
      type: 'string',
      options: {
        list: [
          { title: 'Pending Review', value: 'pending' },
          { title: 'Under Review', value: 'reviewing' },
          { title: 'Approved', value: 'approved' },
          { title: 'Rejected', value: 'rejected' },
          { title: 'On Hold', value: 'on-hold' }
        ],
        layout: 'radio'
      },
      initialValue: 'pending',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted Date',
      type: 'datetime',
      readOnly: true,
      validation: (Rule) => Rule.required(),
      description: 'When the application was submitted'
    }),

    // Personal Information
    defineField({
      name: 'fullName',
      title: 'Full Name',
      type: 'string',
      fieldset: 'personal',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'email',
      fieldset: 'personal',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      fieldset: 'personal',
      validation: (Rule) => Rule.required(),
    }),

    // Business Information
    defineField({
      name: 'businessName',
      title: 'Business Name',
      type: 'string',
      fieldset: 'business',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'businessType',
      title: 'Business Type',
      type: 'string',
      fieldset: 'business',
      options: {
        list: [
          { title: 'Retailer', value: 'retailer' },
          { title: 'Distributor', value: 'distributor' },
          { title: 'Wholesaler', value: 'wholesaler' },
          { title: 'E-commerce', value: 'e-commerce' },
          { title: 'Other', value: 'other' }
        ]
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'investmentCapacity',
      title: 'Investment Capacity',
      type: 'string',
      fieldset: 'business',
      options: {
        list: [
          { title: '5-10 Lakhs', value: '5-10-lakhs' },
          { title: '10-25 Lakhs', value: '10-25-lakhs' },
          { title: '25-50 Lakhs', value: '25-50-lakhs' },
          { title: '50 Lakhs - 1 Crore', value: '50-1-crore' },
          { title: '1 Crore+', value: '1-crore-plus' }
        ]
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'experience',
      title: 'Business Experience',
      type: 'text',
      fieldset: 'business',
      description: 'Previous experience in similar business or relevant background'
    }),

    // Location Information
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      fieldset: 'location',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'state',
      title: 'State',
      type: 'string',
      fieldset: 'location',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'pincode',
      title: 'PIN Code',
      type: 'string',
      fieldset: 'location',
      validation: (Rule) => Rule.required().length(6),
    }),

    // Agreement
    defineField({
      name: 'agreesToTerms',
      title: 'Agreed to Terms and Conditions',
      type: 'boolean',
      validation: (Rule) => Rule.required().valid(true),
    }),

    // Metadata
    defineField({
      name: 'source',
      title: 'Application Source',
      type: 'string',
      fieldset: 'meta',
      options: {
        list: [
          { title: 'Website', value: 'website' },
          { title: 'Phone Inquiry', value: 'phone' },
          { title: 'Email', value: 'email' },
          { title: 'In-Person', value: 'in-person' },
          { title: 'Social Media', value: 'social' }
        ]
      },
      initialValue: 'website'
    }),
    defineField({
      name: 'ipAddress',
      title: 'IP Address',
      type: 'string',
      fieldset: 'meta',
      readOnly: true,
    }),
    defineField({
      name: 'userAgent',
      title: 'User Agent',
      type: 'text',
      fieldset: 'meta',
      readOnly: true,
    }),

    // Follow-up Notes
    defineField({
      name: 'notes',
      title: 'Internal Notes',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'date', title: 'Date', type: 'datetime', initialValue: () => new Date().toISOString() },
            { name: 'author', title: 'Author', type: 'string' },
            { name: 'note', title: 'Note', type: 'text', validation: (Rule) => Rule.required() }
          ],
          preview: {
            select: {
              title: 'note',
              subtitle: 'author',
              date: 'date'
            },
            prepare(selection) {
              const {title, subtitle, date} = selection
              return {
                title: title ? title.slice(0, 50) + '...' : 'Note',
                subtitle: subtitle ? `${subtitle} • ${new Date(date).toLocaleDateString()}` : new Date(date).toLocaleDateString()
              }
            }
          }
        }
      ],
      description: 'Internal notes for tracking follow-ups and communication'
    }),

    // Contact History
    defineField({
      name: 'lastContactDate',
      title: 'Last Contact Date',
      type: 'datetime',
    }),
    defineField({
      name: 'nextFollowUp',
      title: 'Next Follow-up Date',
      type: 'datetime',
    })
  ],
  orderings: [
    {
      title: 'Newest First',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }]
    },
    {
      title: 'Oldest First',
      name: 'submittedAtAsc',
      by: [{ field: 'submittedAt', direction: 'asc' }]
    },
    {
      title: 'Status',
      name: 'status',
      by: [{ field: 'status', direction: 'asc' }, { field: 'submittedAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'fullName',
      subtitle: 'businessName',
      status: 'status',
      submittedAt: 'submittedAt',
      city: 'city'
    },
    prepare(selection) {
      const {title, subtitle, status, submittedAt, city} = selection
      const statusEmoji = {
        pending: '⏳',
        reviewing: '👀',
        approved: '✅',
        rejected: '❌',
        'on-hold': '⏸️'
      }
      
      return {
        title: title,
        subtitle: `${statusEmoji[status] || '⏳'} ${subtitle} • ${city} • ${new Date(submittedAt).toLocaleDateString()}`
      }
    }
  }
})