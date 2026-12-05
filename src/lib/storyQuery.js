// Shared by the live story page and the draft preview page.
export const storyQuery = `*[_type == "story" && slug.current == $slug][0]{
name,
  discipline,
  location,
  title,
  body,
  content,
  leadStyle,
  leadImage,
  leadSide,
  subheading,
  imageCredits,
  textCredits,
  portrait,
  slug,
  tag
}`
