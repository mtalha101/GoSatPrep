import { ArrowLeft, BookOpen, Calendar, Clock, Lightbulb, Target } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import Footer from '../components/layout/Footer';
import Loading from '../components/ui/Loading';
import { getAllTips, getTipBySlug, type Tip } from '../lib/tips';

export default function TipDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const siteUrl = window.location.origin;
  const [tip, setTip] = useState<Tip | null>(null);
  const [allTips, setAllTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTip = async () => {
      if (!slug) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const [fetchedTip, fetchedAllTips] = await Promise.all([
          getTipBySlug(slug),
          getAllTips(),
        ]);
        setTip(fetchedTip);
        setAllTips(fetchedAllTips);
      } catch (err) {
        console.error('Error loading tip:', err);
        setError('Failed to load tip. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTip();
  }, [slug]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-950 min-h-screen">
        <div className="flex justify-center items-center py-20">
          <Loading />
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !tip) {
    return (
      <div className="bg-white dark:bg-gray-950 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {error ? 'Error Loading Tip' : 'Tip Not Found'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            {error || "The tip you're looking for doesn't exist."}
          </p>
          <Link
            to="/tips"
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline"
          >
            <ArrowLeft size={16} />
            Back to Tips and Tricks
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const pageTitle = `${tip.title} - GoSATPrep`;
  const pageDescription = tip.excerpt;
  const logoUrl = `${siteUrl}/logo.png`;
  const pageUrl = `${siteUrl}/tips/${tip.slug}`;

  const getCategoryIcon = () => {
    switch (tip.category) {
      case 'math':
        return <Target className="text-primary-600 dark:text-primary-400 w-6 h-6" />;
      case 'reading':
        return <BookOpen className="text-primary-600 dark:text-primary-400 w-6 h-6" />;
      case 'writing':
        return <Lightbulb className="text-primary-600 dark:text-primary-400 w-6 h-6" />;
      default:
        return <Lightbulb className="text-primary-600 dark:text-primary-400 w-6 h-6" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-950">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={pageUrl} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={pageUrl} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24 pb-12">
          <Link
            to="/tips"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Tips and Tricks</span>
          </Link>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900">
                {getCategoryIcon()}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="capitalize font-medium">{tip.category}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  <span>{tip.readTime} min read</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{tip.publishedAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {tip.title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400">
              {tip.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 md:py-20 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert max-w-none markdown-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
              rehypePlugins={[rehypeKatex]}
            >
              {tip.content}
            </ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Related Tips Section */}
      <section className="py-12 md:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
            More Tips and Tricks
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allTips
              .filter((t) => t.id !== tip.id)
              .slice(0, 3)
              .map((relatedTip) => (
                <Link
                  key={relatedTip.id}
                  to={`/tips/${relatedTip.slug}`}
                  className="group bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all"
                >
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {relatedTip.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {relatedTip.excerpt}
                  </p>
                </Link>
              ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/tips"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-medium"
            >
              View All Tips
              <ArrowLeft size={16} className="rotate-180" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

