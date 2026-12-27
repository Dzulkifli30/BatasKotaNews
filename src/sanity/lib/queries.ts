export const categoryFields = `
  _id, title, "slug": slug.current, description,
  "postCount": count(*[_type == "post" && references(^._id)])
`;

export const postCardFields = `
  _id, title, "slug": slug.current, excerpt, mainImage, publishedAt, isFeatured,
  "category": category->{_id, title, "slug": slug.current}
`;

export const allCategoriesQuery = `*[_type == "category"] | order(title asc) { ${categoryFields} }`;
export const categoryBySlugQuery = `*[_type == "category" && slug.current == $slug][0] { ${categoryFields} }`;
export const featuredPostQuery = `*[_type == "post" && isFeatured == true] | order(publishedAt desc)[0] { ${postCardFields} }`;
export const popularPostsQuery = `*[_type == "post"] | order(isFeatured desc, publishedAt desc)[0...5] { ${postCardFields} }`;
export const latestPostQuery = `*[_type == "post"] | order(publishedAt desc)[0...12] { ${postCardFields} }`;
export const postsByCategoryQuery = `*[_type == "post" && category->slug.current == $slug] | order(publishedAt desc) { ${postCardFields} }`;
export const searchPostsQuery = `*[_type == "post" && (title match $q || excerpt match $q || category->title match $q)] | order(publishedAt desc)[0...20] { ${postCardFields} }`;
export const postBySlugQuery = `*[_type == "post" && slug.current == $slug][0] {
  ${postCardFields}, body, author
}`;
export const relatedPostsQuery = `*[_type == "post" && category._ref == $categoryId && slug.current != $slug] | order(publishedAt desc)[0...3] { ${postCardFields} }`;
export const allAuthorsQuery = `*[_type == "author"] | order(_createdAt asc) { _id, name, role }`;
export const siteSettingsQuery = `*[_type == "siteSettings"][0] { siteName, tagline, aboutDescription, contactEmail, contactPhone, address, socialLinks }`;
export const sitemapPostsQuery = `*[_type == "post" && defined(slug.current)] { "slug": slug.current, _updatedAt }`;
export const sitemapCategoriesQuery = `*[_type == "category" && defined(slug.current)] { "slug": slug.current, _updatedAt }`;
export const latestTenPostsQuery = `
  *[_type == "post" && defined(slug.current) && slug.current != $slug]
  | order(publishedAt desc)[0...10] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    publishedAt,
    author,
    category->{ _id, title, "slug": slug.current }
  }
`;
