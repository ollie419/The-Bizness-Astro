import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'

// Left-hand menu: only the three things you actually edit.
// To bring back the GROQ query tool: npm i @sanity/vision, then add visionTool() to plugins.
const structure = (S) =>
  S.list()
    .title('The Bizness')
    .items([
      S.documentTypeListItem('story').title('Stories'),
      S.documentTypeListItem('moodboard').title('IMG'),
      S.documentTypeListItem('info').title('Info page'),
    ])

export default defineConfig({
  name: 'default',
  title: 'the bizness',

  projectId: 'rscqwpq1',
  dataset: 'production',

  plugins: [structureTool({structure})],

  schema: {
    types: schemaTypes,
  },
})
