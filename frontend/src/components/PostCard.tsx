import Link from 'next/link';
import Image from 'next/image';
import { Post, getFeaturedImageUrl, formatDate, truncateText } from '@/lib/wordpress';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = getFeaturedImageUrl(post, 'medium');
  const excerpt = truncateText(post.excerpt.rendered, 120);

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
      {/* Image */}
      <Link href={`/blog/${post.slug}`} className="block relative aspect-video bg-gray-100">
        {featuredImage ? (
          <Image
            src={featuredImage}
            alt={post.title.rendered.replace(/<[^>]*>/g, '')}
            fill
            className="object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
            <svg
              className="w-12 h-12 text-primary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
              />
            </svg>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Date */}
        <time className="text-xs text-gray-500 uppercase tracking-wide">
          {formatDate(post.date)}
        </time>

        {/* Title */}
        <h2 className="mt-2 mb-3">
          <Link
            href={`/blog/${post.slug}`}
            className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </h2>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {excerpt}
        </p>

        {/* Read More */}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-primary-600 hover:text-primary-800 text-sm font-medium group/link"
        >
          Leggi tutto
          <svg
            className="w-4 h-4 group-hover/link:translate-x-1 transition"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}
