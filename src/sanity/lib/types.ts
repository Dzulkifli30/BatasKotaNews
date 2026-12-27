import type { PortableTextBlock } from "next-sanity";

export type SanityImage = {
  asset?: { _ref?: string; _id?: string; url?: string };
  alt?: string;
  caption?: string;
};

export type Category = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  postCount?: number;
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  mainImage?: SanityImage;
  publishedAt: string;
  isFeatured?: boolean;
  category?: Pick<Category, "_id" | "title" | "slug">;
  author?: string;
  body?: PortableTextBlock[];
};

export type Author = {
  _id: string;
  name: string;
  role?: string;
};

export type SiteSettings = {
  siteName?: string;
  tagline?: string;
  aboutDescription?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    facebook?: string;
    youtube?: string;
    tiktok?: string;
    linkedin?: string;
  };
};
