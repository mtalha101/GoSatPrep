import { Brain, GraduationCap, Target, Users } from 'lucide-react';
import { Helmet } from 'react-helmet';
import Footer from '../components/layout/Footer';

export default function AboutUsPage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'About Us - GoSATPrep';
  const pageDescription = 'Learn about GoSATPrep and our mission to help students achieve their target SAT scores through personalized AI-powered preparation.';
  const logoUrl = `${siteUrl}/logo.png`;

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To help every student reach their target SAT score through personalized, adaptive learning powered by AI technology.',
    },
    {
      icon: Brain,
      title: 'Innovation',
      description: 'We leverage cutting-edge AI to create study plans and mock tests tailored to each student\'s unique strengths and weaknesses.',
    },
    {
      icon: GraduationCap,
      title: 'Student Success',
      description: 'Your success is our success. We\'re committed to providing the tools and support you need to excel on the SAT.',
    },
    {
      icon: Users,
      title: 'Accessibility',
      description: 'Quality SAT preparation should be accessible to everyone. That\'s why we offer comprehensive features at an affordable price.',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-950">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/about`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/about`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/about`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              About GoSATPrep
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Empowering students to achieve their SAT goals through personalized, AI-driven preparation
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              GoSATPrep is an AI-powered platform designed to help students maximize their SAT scores through personalized study plans, adaptive practice, and comprehensive mock tests.
            </p>
            <p>
              We believe that every student deserves access to high-quality SAT preparation that adapts to their unique learning style and targets their specific areas for improvement. Our platform uses advanced algorithms to analyze performance, predict scores, and create customized study paths that focus on what matters most for each individual student.
            </p>
            <p>
              Whether you're just starting your SAT journey or looking to fine-tune your skills before test day, GoSATPrep provides the tools, insights, and support you need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What We Stand For
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Our core values guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400 w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get in Touch
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Have questions or feedback? We'd love to hear from you.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Contact us at{' '}
            <a
              href="mailto:hello@gosatprep.com"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              hello@gosatprep.com
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

