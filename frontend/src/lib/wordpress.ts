const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL || 'http://localhost:8080/wp-json/wp/v2';

// Tipi TypeScript
export interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  featured_media: number;
  categories: number[];
  tags: number[];
  author: number;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
      media_details: {
        sizes: {
          medium?: { source_url: string };
          large?: { source_url: string };
          full?: { source_url: string };
        };
      };
    }>;
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>;
    author?: Array<{ name: string; avatar_urls: { [key: string]: string } }>;
  };
}

export interface Page {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  parent: number;
  menu_order: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  parent: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  count: number;
}

// Funzione helper per fetch con gestione errori
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${WP_API_URL}${endpoint}`;

  const res = await fetch(url, {
    ...options,
    next: { revalidate: 60 }, // Cache per 60 secondi
  });

  if (!res.ok) {
    throw new Error(`Errore API: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ============ POSTS ============

export async function getPosts(perPage: number = 10, page: number = 1): Promise<Post[]> {
  return fetchAPI<Post[]>(`/posts?per_page=${perPage}&page=${page}&_embed`);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const posts = await fetchAPI<Post[]>(`/posts?slug=${slug}&_embed`);
  return posts[0] || null;
}

export async function getPostById(id: number): Promise<Post> {
  return fetchAPI<Post>(`/posts/${id}?_embed`);
}

export async function getPostsByCategory(categoryId: number, perPage: number = 10): Promise<Post[]> {
  return fetchAPI<Post[]>(`/posts?categories=${categoryId}&per_page=${perPage}&_embed`);
}

export async function searchPosts(query: string, perPage: number = 10): Promise<Post[]> {
  return fetchAPI<Post[]>(`/posts?search=${encodeURIComponent(query)}&per_page=${perPage}&_embed`);
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await fetchAPI<Post[]>('/posts?per_page=100&_fields=slug');
  return posts.map((post) => post.slug);
}

// ============ PAGES ============

export async function getPages(): Promise<Page[]> {
  return fetchAPI<Page[]>('/pages?per_page=100');
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const pages = await fetchAPI<Page[]>(`/pages?slug=${slug}`);
  return pages[0] || null;
}

export async function getPageById(id: number): Promise<Page> {
  return fetchAPI<Page>(`/pages/${id}`);
}

// ============ CATEGORIES ============

export async function getCategories(): Promise<Category[]> {
  return fetchAPI<Category[]>('/categories?per_page=100');
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await fetchAPI<Category[]>(`/categories?slug=${slug}`);
  return categories[0] || null;
}

// ============ TAGS ============

export async function getTags(): Promise<Tag[]> {
  return fetchAPI<Tag[]>('/tags?per_page=100');
}

// ============ UTILS ============

export function getFeaturedImageUrl(post: Post, size: 'medium' | 'large' | 'full' = 'large'): string | null {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  if (!media) return null;

  return media.media_details?.sizes?.[size]?.source_url || media.source_url;
}

export function getAuthorName(post: Post): string {
  return post._embedded?.author?.[0]?.name || 'Autore';
}

export function getCategories_fromPost(post: Post): Array<{ id: number; name: string; slug: string }> {
  return post._embedded?.['wp:term']?.[0] || [];
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('it-IT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

export function truncateText(text: string, maxLength: number): string {
  const stripped = stripHtml(text);
  if (stripped.length <= maxLength) return stripped;
  return stripped.substring(0, maxLength).trim() + '...';
}
