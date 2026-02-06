import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">WP</span>
              </div>
              <span className="font-semibold text-white">WP Headless</span>
            </Link>
            <p className="text-sm max-w-md">
              Un esempio di sito WordPress Headless costruito con Next.js.
              Backend WordPress + Frontend React per il meglio di entrambi i mondi.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Navigazione</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Risorse</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="http://localhost:8080/wp-admin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  WordPress Admin
                </a>
              </li>
              <li>
                <a
                  href="http://localhost:8080/wp-json/wp/v2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  API REST
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Next.js Docs
                </a>
              </li>
              <li>
                <a
                  href="https://developer.wordpress.org/rest-api/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  WP REST API Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {currentYear} WordPress Headless. Tutti i diritti riservati.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span>Fatto con</span>
            <div className="flex items-center gap-2">
              <span className="bg-gray-800 px-2 py-1 rounded text-xs">Next.js</span>
              <span className="bg-gray-800 px-2 py-1 rounded text-xs">WordPress</span>
              <span className="bg-gray-800 px-2 py-1 rounded text-xs">Tailwind</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
