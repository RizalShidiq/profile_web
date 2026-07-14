const skillSchema = {
  name: 'skill',
  title: 'Skill',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'icon',
      title: 'Google Material Icon Name',
      description: 'Find icon names at https://fonts.google.com/icons (e.g. "html", "javascript", "code_blocks")',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'percentage',
      title: 'Proficiency Percentage',
      type: 'number',
      validation: (Rule) => Rule.required().min(0).max(100),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
      validation: (Rule) => Rule.required(),
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'percentage',
    },
    prepare(selection) {
      const {title, subtitle} = selection;
      return {
        title: title,
        subtitle: `${subtitle}%`,
      };
    }
  }
};

export default skillSchema;
