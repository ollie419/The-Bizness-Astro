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

// "Open preview" button on stories. Opens the draft on the live site (no rebuild needed).
const PREVIEW_BASE = 'https://the-bizness-astro.vercel.app'
const openPreview = (props) => {
  const slug = props.draft?.slug?.current || props.published?.slug?.current
  return {
    label: 'Open preview',
    onHandle: () => {
      if (!slug) {
        window.alert('Add a slug first: Credits & URL tab, then click Generate.')
      } else {
        window.open(`${PREVIEW_BASE}/preview/${slug}`, '_blank')
      }
      props.onComplete()
    },
  }
}

export default defineConfig({
  name: 'default',
  title: 'the bizness',

  projectId: 'rscqwpq1',
  dataset: 'production',

  plugins: [structureTool({structure})],

  schema: {
    types: schemaTypes,
  },

  document: {
    actions: (prev, {schemaType}) => (schemaType === 'story' ? [openPreview, ...prev] : prev),
  },
})
