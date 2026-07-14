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
      title: 'Role / Job Title',
      type: 'string',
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
      title: 'About Paragraph 1',
      type: 'text',
    },
    {
      name: 'aboutDescription2',
      title: 'About Paragraph 2',
      type: 'text',
    },
  ]
};
