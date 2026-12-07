export default {
  name: 'story',
  title: 'Story',
  type: 'document',

  groups: [
    { name: 'lead', title: 'Lead', default: true },
    { name: 'content', title: 'Content' },
    { name: 'card', title: 'Homepage card' },
    { name: 'details', title: 'Credits & URL' },
  ],

  orderings: [
    { title: 'Newest first', name: 'createdDesc', by: [{ field: '_createdAt', direction: 'desc' }] },
    { title: 'Name A–Z', name: 'nameAsc', by: [{ field: 'name', direction: 'asc' }] },
  ],

  preview: {
    select: { title: 'name', subtitle: 'title', media: 'portrait' },
    prepare: ({ title, subtitle, media }) => ({
      title: title || 'Untitled story',
      subtitle,
      media,
    }),
  },

  fields: [
    // ── LEAD ────────────────────────────────────────────────
    { name: 'title', title: 'Article title', type: 'string', group: 'lead' },
    {
      name: 'leadStyle',
      title: 'Lead layout',
      description: 'How the top of the article looks.',
      type: 'string',
      group: 'lead',
      options: {
        list: [
          { title: 'Standard (portrait, then title)', value: 'standard' },
          { title: 'Full screen width image (edge to edge, up to the side lines)', value: 'fullwidth' },
          { title: 'Landscape image (contained width)', value: 'landscape' },
          { title: 'Large image left/right with big title beside it', value: 'side' },
          { title: 'XLarge image left/right with big title beside it (up to the side line)', value: 'sidexl' },
          { title: 'Full-width image with title overlaid', value: 'overlay' },
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    },
    {
      name: 'subheading',
      title: 'Subheading',
      description: 'Shown under the title.',
      type: 'string',
      group: 'lead',
      hidden: ({ document }) => !document?.leadStyle || document.leadStyle === 'standard',
    },
    {
      name: 'leadImage',
      title: 'Lead image',
      description: 'Falls back to the portrait on the Homepage card tab if empty.',
      type: 'image',
      group: 'lead',
      options: { hotspot: true },
      hidden: ({ document }) => !document?.leadStyle || document.leadStyle === 'standard',
    },
    {
      name: 'leadSide',
      title: 'Lead image side',
      type: 'string',
      group: 'lead',
      options: {
        list: [
          { title: 'Image left', value: 'left' },
          { title: 'Image right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
      hidden: ({ document }) => !['side', 'sidexl'].includes(document?.leadStyle),
    },

    // ── CONTENT ─────────────────────────────────────────────
    {
      name: 'content',
      title: 'Article content',
      description: 'Add blocks in the order they should appear.',
      type: 'array',
      group: 'content',
      of: [
        { type: 'textBlock' },
        { type: 'fullImage' },
        { type: 'splitBlock' },
        { type: 'imageRow' },
        { type: 'scrollGallery' },
        { type: 'rollingImage' },
      ],
    },
    {
      // Old single-column body. Only shown on stories that still have text in it.
      name: 'body',
      title: 'Body text (old)',
      description: 'Only used if Article content above is empty.',
      type: 'array',
      group: 'content',
      of: [{ type: 'block' }],
      hidden: ({ document }) => !document?.body || document.body.length === 0,
    },

    // ── HOMEPAGE CARD ───────────────────────────────────────
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      group: 'card',
      validation: (Rule) => Rule.required(),
    },
    { name: 'discipline', title: 'Discipline', type: 'string', group: 'card' },
    { name: 'location', title: 'Location', type: 'string', group: 'card' },
    {
      name: 'portrait',
      title: 'Portrait image',
      description: 'Shown on the homepage card, and as the lead image in the Standard layout.',
      type: 'image',
      group: 'card',
      options: { hotspot: true },
    },
    {
      name: 'blurb',
      title: 'Card blurb',
      description: 'Short text shown when you hover the homepage card.',
      type: 'text',
      rows: 3,
      group: 'card',
    },
    {
      name: 'tag',
      title: 'Tag',
      type: 'string',
      group: 'card',
      options: {
        list: [
          { title: 'Art', value: 'art' },
          { title: 'Architecture', value: 'architecture' },
          { title: 'Design', value: 'design' },
          { title: 'Fashion', value: 'fashion' },
          { title: 'Film', value: 'film' },
          { title: 'Food', value: 'food' },
          { title: 'Home & Interior', value: 'home' },
          { title: 'Music/Sound', value: 'music' },
          { title: 'Photography', value: 'photography' },
          { title: 'Sport', value: 'sport' },
        ],
      },
    },

    // ── CREDITS & URL ───────────────────────────────────────
    { name: 'imageCredits', title: 'Image credits', type: 'string', group: 'details' },
    { name: 'textCredits', title: 'Text credits', type: 'string', group: 'details' },
    {
      name: 'slug',
      title: 'Slug',
      description: 'The story URL. Click Generate. A story without a slug will not appear on the site.',
      type: 'slug',
      group: 'details',
      options: { source: 'name' },
      validation: (Rule) => Rule.required(),
    },
  ],
}
