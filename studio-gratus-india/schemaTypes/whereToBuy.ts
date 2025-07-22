import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'whereToBuy',
  title: 'Where to Buy',
  type: 'document',
  fields: [
    defineField({
      name: 'marketplaces',
      title: 'Marketplaces',
      type: 'array',
      of: [
        defineField({
          name: 'marketplace',
          title: 'Marketplace',
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'url', title: 'URL', type: 'url', validation: (Rule) => Rule.required() },
            { name: 'logo', title: 'Logo', type: 'image' },
            { name: 'qr', title: 'QR Code', type: 'image' },
          ],
        }),
      ],
    }),
  ],
}); 