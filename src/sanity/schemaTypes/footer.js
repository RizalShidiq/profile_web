export default {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    {
      name: 'brandName',
      title: 'Brand / Display Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      description: 'e.g. "All rights reserved."',
    },
  ],
};
