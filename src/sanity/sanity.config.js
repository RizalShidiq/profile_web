import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

// Singleton document types that should only have one instance
const singletonTypes = new Set(['hero', 'about', 'contact', 'footer']);

export default defineConfig({
  name: 'default',
  title: 'Portfolio Studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // --- Page Sections (Singletons) ---
            S.listItem()
              .title('Page Sections')
              .child(
                S.list()
                  .title('Page Sections')
                  .items([
                    S.listItem()
                      .title('Hero Section')
                      .child(S.editor().schemaType('hero').documentId('hero')),
                    S.listItem()
                      .title('About Section')
                      .child(S.editor().schemaType('about').documentId('about')),
                    S.listItem()
                      .title('Contact Section')
                      .child(S.editor().schemaType('contact').documentId('contact')),
                    S.listItem()
                      .title('Footer')
                      .child(S.editor().schemaType('footer').documentId('footer')),
                  ])
              ),
            S.divider(),
            // --- Collections ---
            S.documentTypeListItem('experience').title('Work Experience'),
            S.documentTypeListItem('project').title('Projects'),
            S.documentTypeListItem('skill').title('Skills'),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    // Prevent singletons from being created via the "New document" button
    templates: (templates) =>
      templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // Prevent singletons from being duplicated or deleted
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && !['unpublish', 'delete', 'duplicate'].includes(action))
        : input,
  },
});
