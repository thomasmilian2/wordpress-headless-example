import Link from 'next/link';

export const metadata = {
  title: 'Chi Siamo - WP Headless',
  description: 'Scopri il progetto WordPress Headless: architettura, tecnologie e il team dietro questo sito.',
};

const technologies = [
  {
    name: 'Next.js 14',
    description: 'Framework React con rendering server-side e generazione statica.',
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    description: 'CMS headless che gestisce i contenuti ed espone le REST API.',
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    description: 'Utility-first CSS framework per un design moderno e responsive.',
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    name: 'Docker',
    description: 'Containerizzazione completa per sviluppo e deploy riproducibili.',
    icon: (
      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

export default function ChiSiamoPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Chi Siamo</h1>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Un progetto dimostrativo che unisce la potenza di WordPress con la velocit&agrave; di Next.js
          </p>
        </div>
      </section>

      {/* Il Progetto */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">Il Progetto</h2>
          <div className="prose prose-lg text-gray-600 space-y-4">
            <p>
              <strong>WP Headless</strong> nasce come esempio pratico di architettura headless:
              WordPress viene utilizzato esclusivamente come backend per la gestione dei contenuti,
              mentre il frontend è costruito con Next.js e React.
            </p>
            <p>
              Questa separazione offre il meglio di entrambi i mondi: la familiarità e flessibilità
              dell&apos;editor di WordPress per chi crea i contenuti, e le performance di un&apos;applicazione
              moderna per chi naviga il sito.
            </p>
          </div>
        </div>
      </section>

      {/* Architettura */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Architettura</h2>
          <p className="text-gray-600 text-center mb-12 max-w-xl mx-auto">
            Il sistema è composto da tre container Docker che comunicano tramite una rete interna.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-4xl mx-auto">
            {/* WordPress */}
            <div className="bg-white p-6 rounded-xl shadow-sm text-center flex-1 w-full">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-blue-600">WP</span>
              </div>
              <h3 className="font-semibold text-lg">WordPress</h3>
              <p className="text-gray-500 text-sm mt-1">CMS + REST API</p>
              <code className="text-xs text-gray-400 mt-2 block">:8080</code>
            </div>

            {/* Arrow */}
            <div className="text-gray-400 text-2xl md:rotate-0 rotate-90">
              &harr;
            </div>

            {/* Next.js */}
            <div className="bg-white p-6 rounded-xl shadow-sm text-center flex-1 w-full">
              <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-primary-600">N</span>
              </div>
              <h3 className="font-semibold text-lg">Next.js</h3>
              <p className="text-gray-500 text-sm mt-1">Frontend React</p>
              <code className="text-xs text-gray-400 mt-2 block">:3000</code>
            </div>

            {/* Arrow */}
            <div className="text-gray-400 text-2xl md:rotate-0 rotate-90">
              &harr;
            </div>

            {/* MySQL */}
            <div className="bg-white p-6 rounded-xl shadow-sm text-center flex-1 w-full">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl font-bold text-orange-600">DB</span>
              </div>
              <h3 className="font-semibold text-lg">MySQL</h3>
              <p className="text-gray-500 text-sm mt-1">Database</p>
              <code className="text-xs text-gray-400 mt-2 block">:3306</code>
            </div>
          </div>
        </div>
      </section>

      {/* Tecnologie */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Tecnologie Utilizzate</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {technologies.map((tech) => (
              <div key={tech.name} className="bg-white border border-gray-100 p-6 rounded-xl hover:shadow-md transition">
                <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center mb-4">
                  {tech.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{tech.name}</h3>
                <p className="text-gray-600 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Vuoi provare?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Inizia a creare contenuti su WordPress e guardali apparire in tempo reale sul frontend.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/blog"
              className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Vai al Blog
            </Link>
            <a
              href="http://localhost:8080/wp-admin"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition"
            >
              Apri WordPress Admin
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
