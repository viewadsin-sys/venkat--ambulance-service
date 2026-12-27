import blogsData from './blogs.json';

export type BlogBlock =
  | { type: 'p' | 'h3'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  date: string;
  tag: string;
  readMinutes: number;
  blocks: BlogBlock[];
}

export interface BlogListMeta {
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
}

export const blogListMeta: BlogListMeta = blogsData.list;
export const blogPosts: BlogPost[] = blogsData.posts as BlogPost[];

export const getBlogBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatBlogDate = (isoDate: string): string =>
  dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
