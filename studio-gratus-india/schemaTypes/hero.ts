import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'hero',
  title: 'Hero Banner',
  type: 'document',
  fields: [
    defineField({
      name: 'slides',
      title: 'Hero Slides',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'heroSlide',
          title: 'Hero Slide',
          fields: [
            defineField({
              name: 'headline',
              title: 'Headline',
              type: 'string',
            }),
            defineField({
              name: 'subheadline',
              title: 'Subheadline',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'backgroundImage',
              title: 'Background Image',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'overlayOpacity',
              title: 'Overlay Opacity',
              type: 'number',
              initialValue: 20,
              validation: (Rule) => Rule.min(0).max(80),
              description: 'Opacity of the dark overlay (0-80%)',
            }),
            defineField({
              name: 'textPosition',
              title: 'Text Position',
              type: 'string',
              options: {
                list: [
                  { title: 'Center', value: 'center' },
                  { title: 'Left', value: 'left' },
                  { title: 'Right', value: 'right' },
                ],
              },
              initialValue: 'center',
            }),
            defineField({
              name: 'primaryButton',
              title: 'Primary Button',
              type: 'object',
              fields: [
                defineField({
                  name: 'text',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'link',
                  title: 'Link',
                  type: 'string',
                }),
              ],
            }),
            defineField({
              name: 'secondaryButton',
              title: 'Secondary Button',
              type: 'object',
              fields: [
                defineField({
                  name: 'text',
                  title: 'Button Text',
                  type: 'string',
                }),
                defineField({
                  name: 'link',
                  title: 'Link',
                  type: 'string',
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'headline',
              subtitle: 'subheadline',
              media: 'backgroundImage',
            },
          },
        },
      ],
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: 'autoScrollEnabled',
      title: 'Enable Auto Scroll',
      type: 'boolean',
      initialValue: true,
      description: 'Automatically cycle through slides',
    }),
    defineField({
      name: 'autoScrollInterval',
      title: 'Auto Scroll Interval (seconds)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(3).max(10),
      hidden: ({ parent }) => !parent?.autoScrollEnabled,
    }),
    defineField({
      name: 'showIndicators',
      title: 'Show Slide Indicators',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'showNavigation',
      title: 'Show Navigation Arrows',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      slides: 'slides',
      autoScroll: 'autoScrollEnabled',
    },
    prepare({ slides, autoScroll }) {
      const slideCount = slides?.length || 0;
      return {
        title: `Hero Banner (${slideCount} slide${slideCount !== 1 ? 's' : ''})`,
        subtitle: autoScroll ? 'Auto-scroll enabled' : 'Manual navigation only',
      };
    },
  },
}); 