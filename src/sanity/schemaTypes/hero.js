export default {
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role/Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'heroImage',
      title: 'Hero Portrait Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'cvFile',
      title: 'CV / Resume File (PDF)',
      type: 'file',
    },
  ],
};
