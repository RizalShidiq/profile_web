const experienceSchema = {
  name: 'experience',
  title: 'Work Experience',
  type: 'document',
  fields: [
    {
      name: 'role',
      title: 'Job Title / Role',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'company',
      title: 'Company / Organization',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'period',
      title: 'Employment Period',
      description: 'e.g. "April 2026 – Present"',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location',
      description: 'e.g. "Jakarta, Indonesia"',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Role Summary / Description',
      type: 'text',
    },
    {
      name: 'highlights',
      title: 'Key Responsibilities / Achievements',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    },
  ],
  preview: {
    select: {
      title: 'role',
      subtitle: 'company',
    },
    prepare(selection) {
      const { title, subtitle } = selection;
      return {
        title: title,
        subtitle: subtitle,
      };
    },
  },
};

export default experienceSchema;
