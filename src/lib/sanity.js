import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'rscqwpq1',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  apiVersion: '2024-03-01',
})

// Draft preview only. The token is a server-side secret (no PUBLIC_ prefix) set in Vercel.
// perspective 'previewDrafts' returns the unpublished draft when one exists.
export const previewClient = createClient({
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'rscqwpq1',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  apiVersion: '2024-03-01',
  token: process.env.SANITY_API_READ_TOKEN || import.meta.env.SANITY_API_READ_TOKEN,
  perspective: 'previewDrafts',
})
