export default {
  name: 'profile',
  title: 'Profile Settings',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
    },
    {
      name: 'role',
      title: 'Role',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'heroImage',
      title: 'Hero Portrait Image',
      type: 'image',
      options: { hotspot: true }
    },
    {
      name: 'cvFile',
      title: 'CV / Resume File (PDF)',
      type: 'file',
    },
    {
      name: 'aboutImage',
      title: 'About Section Image',
      type: 'image',
      options: { hotspot: true }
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
  ]
};
