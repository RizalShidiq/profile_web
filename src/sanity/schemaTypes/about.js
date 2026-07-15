export default {
  name: 'about',
  title: 'About Section',
  type: 'document',
  fields: [
    {
      name: 'aboutImage',
      title: 'About Section Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'aboutDescription1',
      title: 'About Description 1',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'aboutDescription2',
      title: 'About Description 2',
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
  ],
};
