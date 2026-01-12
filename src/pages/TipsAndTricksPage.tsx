import { ArrowRight, BookOpen, Lightbulb, Target } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Loading from '../components/ui/Loading';
import { getAllTips, type Tip } from '../lib/tips';

export default function TipsAndTricksPage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'SAT Tips and Tricks - GoSATPrep';
  const pageDescription = 'Discover proven SAT tips and tricks to boost your score. Learn effective strategies for Math, Reading, and Writing sections from expert SAT preparation advice.';
  const logoUrl = `${siteUrl}/logo.png`;

  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTips = async () => {
      try {
        setLoading(true);
        const fetchedTips = await getAllTips();
        setTips(fetchedTips);
      } catch (err) {
        console.error('Error loading tips:', err);
        setError('Failed to load tips. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTips();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-950">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/tips`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/tips`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/tips`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24 pb-12">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900 mb-4">
              <Lightbulb className="text-primary-600 dark:text-primary-400 w-8 h-8" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              SAT Tips and Tricks
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Proven strategies and expert advice to help you maximize your SAT score
            </p>
          </div>
        </div>
      </section>

      {/* Tips Grid Section */}
      <section className="py-12 md:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loading />
            </div>
          ) : error ? (
            <div className="text-center py-20">
              <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="text-primary-600 dark:text-primary-400 hover:underline"
              >
                Retry
              </button>
            </div>
          ) : tips.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 dark:text-gray-400">No tips available at the moment.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tips.map((tip) => (
              <Link
                key={tip.id}
                to={`/tips/${tip.slug}`}
                className="group bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900 group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors">
                    {tip.category === 'math' && <Target className="text-primary-600 dark:text-primary-400 w-6 h-6" />}
                    {tip.category === 'reading' && <BookOpen className="text-primary-600 dark:text-primary-400 w-6 h-6" />}
                    {tip.category === 'writing' && <Lightbulb className="text-primary-600 dark:text-primary-400 w-6 h-6" />}
                    {tip.category === 'general' && <Lightbulb className="text-primary-600 dark:text-primary-400 w-6 h-6" />}
                  </div>
                  <ArrowRight className="text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors w-5 h-5" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                  {tip.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
                  <span className="capitalize">{tip.category}</span>
                  <span>•</span>
                  <span>{tip.readTime} min read</span>
                </div>
              </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

