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
    {
      name: 'width',
      title: 'Width',
      type: 'string',
      options: {
        list: [
          { title: 'Standard (up to 1100px)', value: 'standard' },
          { title: 'Full screen width (edge to edge, up to the side lines)', value: 'screen' },
        ],
        layout: 'radio',
      },
      initialValue: 'standard',
    },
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
    {
      name: 'images',
      title: 'Images',
      description: 'One or more. Several images stack in a column beside the text.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
        },
      ],
    },
    {
      // Old single image, kept so existing blocks still work. Hidden once empty.
      ...imageField('image', 'Image (old)'),
      hidden: ({ parent }) => !parent?.image,
    },
    {
      name: 'caption',
      title: 'Caption (old)',
      type: 'string',
      hidden: ({ parent }) => !parent?.image,
    },
    { name: 'text', title: 'Text', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'slideImages',
      title: 'Slide images sideways while the section stays fixed',
      description: 'Desktop only. Needs 2 or more images. The text stays put while the images slide in one by one as you scroll.',
      type: 'boolean',
      initialValue: false,
    },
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
    select: { oldMedia: 'image', newMedia: 'images.0', blocks: 'text', side: 'imageSide' },
    prepare({ oldMedia, newMedia, blocks, side }) {
      const media = newMedia || oldMedia
      const first = (blocks || []).find((b) => b._type === 'block')
      const text = first?.children?.map((c) => c.text).join('') || ''
      return { media, title: text.slice(0, 80) || 'Text + image', subtitle: `Split — image ${side || 'left'}` }
    },
  },
}

const captionedImages = (min, max) => ({
  name: 'images',
  title: 'Images',
  type: 'array',
  of: [
    {
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'caption', title: 'Caption', type: 'string' }],
    },
  ],
  validation: (Rule) => Rule.min(min).max(max),
})

export const imageRow = {
  name: 'imageRow',
  title: 'Image pair / trio',
  type: 'object',
  fields: [captionedImages(2, 3)],
  preview: {
    select: { images: 'images', media: 'images.0' },
    prepare: ({ images, media }) => ({
      media,
      title: `${(images || []).length} images side by side`,
      subtitle: 'Image pair / trio',
    }),
  },
}

export const scrollGallery = {
  name: 'scrollGallery',
  title: 'Horizontal scroll gallery',
  type: 'object',
  fields: [captionedImages(2, 20)],
  preview: {
    select: { images: 'images', media: 'images.0' },
    prepare: ({ images, media }) => ({
      media,
      title: `${(images || []).length} images`,
      subtitle: 'Horizontal scroll gallery',
    }),
  },
}

export const rollingImage = {
  name: 'rollingImage',
  title: 'Static image, text rolls past',
  type: 'object',
  fields: [
    imageField(),
    { name: 'caption', title: 'Caption', type: 'string' },
    { name: 'text', title: 'Text', type: 'array', of: [{ type: 'block' }] },
    {
      name: 'align',
      title: 'Image position',
      description: 'Far left / far right makes the image larger and sits it right up against the side line. The text rolls past in the space beside it.',
      type: 'string',
      options: {
        list: [
          { title: 'Centre (text rolls over the image)', value: 'center' },
          { title: 'Far left (against the side line)', value: 'left' },
          { title: 'Far right (against the side line)', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
    },
  ],
  preview: {
    select: { media: 'image', blocks: 'text', align: 'align' },
    prepare({ media, blocks, align }) {
      const first = (blocks || []).find((b) => b._type === 'block')
      const text = first?.children?.map((c) => c.text).join('') || ''
      return { media, title: text.slice(0, 80) || 'Static image, text rolls past', subtitle: `Static image — ${align || 'center'}` }
    },
  },
}
