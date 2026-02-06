import { Metadata } from 'next';
import { getPosts, getCategories } from '@/lib/wordpress';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Tutti gli articoli del blog',
};

export default async function BlogPage() {
  let posts = [];
  let categories = [];
  let error = null;

  try {
    [posts, categories] = await Promise.all([
      getPosts(12),
      getCategories(),
    ]);
  } catch (e) {
    error = e instanceof Error ? e.message : 'Errore nel caricamento';
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-gray-600 text-lg">
            Scopri tutti i nostri articoli
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="flex-grow">
            {error ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <p className="text-red-800 font-medium">Errore di connessione</p>
                <p className="text-red-600 text-sm mt-1">{error}</p>
                <p className="text-red-500 text-xs mt-2">
                  Verifica che WordPress sia attivo su localhost:8080
                </p>
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <svg
                  className="w-16 h-16 text-gray-300 mx-auto mb-4"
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
                <h2 className="text-xl font-semibold text-gray-700 mb-2">
                  Nessun articolo pubblicato
                </h2>
                <p className="text-gray-500 mb-4">
                  Inizia a creare contenuti dal pannello WordPress
                </p>
                <a
                  href="http://localhost:8080/wp-admin/post-new.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                >
                  Crea il primo articolo
                </a>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80 flex-shrink-0">
            {/* Categories */}
            {categories.length > 0 && (
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Categorie</h3>
                <ul className="space-y-2">
                  {categories
                    .filter((cat) => cat.count > 0)
                    .map((category) => (
                      <li key={category.id}>
                        <Link
                          href={`/blog/categoria/${category.slug}`}
                          className="flex justify-between items-center text-gray-600 hover:text-primary-600 transition"
                        >
                          <span>{category.name}</span>
                          <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                            {category.count}
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}

            {/* Info Box */}
            <div className="bg-primary-50 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-2 text-primary-900">
                WordPress Headless
              </h3>
              <p className="text-primary-700 text-sm mb-4">
                Questo blog usa WordPress come CMS e Next.js per il frontend.
              </p>
              <a
                href="http://localhost:8080/wp-admin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-800 text-sm font-medium"
              >
                Accedi al pannello →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
