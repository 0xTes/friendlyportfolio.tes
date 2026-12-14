/** Provider-independent article data consumed by writing UI. */
export interface Article {
  id: string;
  title: string;
  slug: string;
  url: string;
  excerpt: string;
  /** ISO 8601 publication timestamp. */
  publishedAt: string;
  author?: string;
  image?: string;
  categories: string[];
}