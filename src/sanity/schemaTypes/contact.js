export default {
  name: 'contact',
  title: 'Contact Section',
  type: 'document',
  fields: [
    {
      name: 'contactHeading',
      title: 'Contact Heading',
      type: 'string',
      description: 'e.g. "Let\'s Work Together"',
    },
    {
      name: 'contactDescription',
      title: 'Contact Description',
      type: 'text',
      description: 'Short paragraph shown below the heading',
    },
    {
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: (Rule) => Rule.email(),
    },
    {
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
    },
    {
      name: 'githubUsername',
      title: 'GitHub Username',
      type: 'string',
      description: 'Displayed label, e.g. "RizalShidiq"',
    },
    {
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
    },
    {
      name: 'linkedinLabel',
      title: 'LinkedIn Label',
      type: 'string',
      description: 'Displayed text, e.g. "Let\'s connect!"',
    },
    {
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
    },
    {
      name: 'instagramUsername',
      title: 'Instagram Username',
      type: 'string',
      description: 'Displayed label, e.g. "@rizalshidiq"',
    },
  ],
};
