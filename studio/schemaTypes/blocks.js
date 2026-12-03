const imageField = (name = 'image', title = 'Image') => ({
  name,
  title,
  type: 'image',
  options: { hotspot: true },
})

export const textBlock = {
  name: 'textBlock',
  title: 'Text',
  type: 'object',
  fields: [
    { name: 'text', title: 'Text', type: 'array', of: [{ type: 'block' }] },
  ],
  preview: {
    select: { blocks: 'text' },
    prepare({ blocks }) {
      const first = (blocks || []).find((b) => b._type === 'block')
      const text = first?.children?.map((c) => c.text).join('') || ''
      return { title: text.slice(0, 80) || 'Text', subtitle: 'Text' }
    },
  },
}

export const fullImage = {
  name: 'fullImage',
  title: 'Full-width image',
  type: 'object',
  fields: [
    imageField(),
    { name: 'caption', title: 'Caption', type: 'string' },
  ],
  preview: {
    select: { media: 'image', title: 'caption' },
    prepare: ({ media, title }) => ({ media, title: title || 'Full-width image', subtitle: 'Full-width image' }),
  },
}

export const splitBlock = {
  name: 'splitBlock',
  title: 'Text + image split',
  type: 'object',
  fields: [
    imageField(),
    { name: 'caption', title: 'Caption', type: 'string' },
    { name: 'text', title: 'Text', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'imageSide',
      title: 'Image side',
      type: 'string',
      options: {
        list: [
          { title: 'Image left', value: 'left' },
          { title: 'Image right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
    },
  ],
  preview: {
    select: { media: 'image', blocks: 'text', side: 'imageSide' },
    prepare({ media, blocks, side }) {
      const first = (blocks || []).find((b) => b._type === 'block')
      const text = first?.children?.map((c) => c.text).join('') || ''
      return { media, title: text.slice(0, 80) || 'Text + image', subtitle: `Split — image ${side || 'left'}` }
    },
  },
}
