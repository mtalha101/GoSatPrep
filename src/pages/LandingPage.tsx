import { ArrowRight, BarChart3, BookOpen, Brain, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Clock, DollarSign, GraduationCap, LineChart, Lock, Play, Star, Target, TrendingUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';
import Loading from '../components/ui/Loading';
import { useAuth } from '../contexts/AuthContext';

export default function LandingPage() {
  const { user, loading } = useAuth();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    checkScrollability();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkScrollability);
      return () => {
        container.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
      };
    }
  }, []);

  // SEO Configuration
  const siteUrl = window.location.origin;
  const pageTitle = 'GoSATPrep - Personalized SAT Preparation Platform';
  const pageDescription = 'Master your SAT with personalized tutoring, custom study plans, full-length mock tests, and 10,000+ practice questions. Improve your score by 150+ points with proven results.';
  const pageKeywords = 'SAT prep, SAT preparation, SAT practice test, SAT tutoring, personalized tutor, SAT study plan, SAT math, SAT english, digital SAT, SAT mock test, college prep';
  const logoUrl = `${siteUrl}/logo.png`;

  const howItWorksSteps = [
    {
      icon: Target,
      title: 'Complete a short assessment in < 10 minutes',
      description: 'Take a quick diagnostic test to identify your strengths and weaknesses across all SAT sections.',
    },
    {
      icon: LineChart,
      title: 'Receive your personalized study plan',
      description: 'Get a custom study plan with score predictions based on your performance, targeting your specific weak areas.',
    },
    {
      icon: BookOpen,
      title: 'Practice with adaptive questions and lessons',
      description: 'Practice with thousands of questions that adapt to your level, with instant AI tutoring whenever you need help.',
    },
    {
      icon: Clock,
      title: 'Unlock your personalized mock test & final score prediction',
      description: 'Take full-length mock tests designed based on your performance to simulate real test conditions and get your predicted score.',
    },
  ];

  const pricingFeatures = [
    'Unlimited practice questions',
    '24/7 AI Tutor access',
    'Personalized study plans',
    'Full-length mock tests',
    'Detailed analytics & insights',
    'Progress tracking',
  ];

  const faqs = [
    {
      question: 'How accurate is the predicted SAT score?',
      answer: 'Our algorithm recalculates your predicted score after every major test, based on your strengths and weaknesses.',
    },
    {
      question: 'Can I cancel anytime?',
      answer: 'Yes — you can cancel your subscription at any time from your dashboard.',
    },
    {
      question: 'How long does the mock test take?',
      answer: 'Around 90 minutes, just like the real SAT mock.',
    },
    {
      question: 'Is the study plan suitable for complete beginners?',
      answer: 'Yes — your plan starts at your current level and gradually increases in difficulty.',
    },
    {
      question: 'Do I get both Math and English study plans?',
      answer: 'Yes — each subject has its own personalized plan and predicted score.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-white dark:bg-gray-950">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />
        <meta property="og:site_name" content="GoSATPrep" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={siteUrl} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        {/* Additional SEO Tags */}
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="author" content="GoSATPrep" />
        <link rel="canonical" href={siteUrl} />

        {/* Schema.org structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "GoSATPrep",
            "description": pageDescription,
            "url": siteUrl,
            "logo": logoUrl,
            "areaServed": "Worldwide",
            "educationalLevel": "High School",
            "teaches": "SAT Preparation",
            "offers": {
              "@type": "EducationalOccupationalProgram",
              "name": "SAT Preparation Program",
              "description": "Comprehensive SAT preparation with personalized tutoring",
              "provider": {
                "@type": "EducationalOrganization",
                "name": "GoSATPrep"
              }
            }
          })}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Headline, Subheadline, CTAs */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-6">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                  Raise Your SAT Score Faster With a Personalized Study Plan Built Around Your Weaknesses
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
                  Take a quick test, get a plan, and boost your SAT score — all tailored to you.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-4">
                {loading ? (
                  <Loading size="md" />
                ) : user ? (
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95 shadow-lg hover:shadow-xl"
                  >
                    Go to Dashboard
                    <ArrowRight className="ml-2" size={20} />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/signup"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95 shadow-lg hover:shadow-xl"
                    >
                      Start Free Assessment
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                    <button
                      onClick={() => {
                        const howItWorksSection = document.getElementById('how-it-works');
                        howItWorksSection?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 active:scale-95"
                    >
                      <Play size={20} />
                      See How It Works
                    </button>
                  </>
                )}
              </div>

              {/* Trust Indicator */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600 dark:text-green-500 w-5 h-5" />
                  <span>100% free to start • No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="text-blue-600 dark:text-blue-500 w-4 h-4" />
                  <span>Secure & encrypted</span>
                </div>
              </div>
            </div>

            {/* Right Column: Demo Screenshot/Animation Placeholder */}
            <div className="relative">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
                {/* Placeholder for demo screenshot/animation showing assessment → study plan */}
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center space-x-4">
                    {/* Assessment Step */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg transform -rotate-2">
                      <Target className="text-blue-600 dark:text-blue-400 w-12 h-12 mx-auto mb-2" />
                      <p className="text-xs font-semibold text-gray-900 dark:text-white text-center">Assessment</p>
                    </div>
                    {/* Arrow */}
                    <ArrowRight className="text-blue-600 dark:text-blue-400 w-8 h-8" />
                    {/* Study Plan Step */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg transform rotate-2">
                      <LineChart className="text-blue-600 dark:text-blue-400 w-12 h-12 mx-auto mb-2" />
                      <p className="text-xs font-semibold text-gray-900 dark:text-white text-center">Study Plan</p>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-500 dark:text-gray-400 bg-white/80 dark:bg-gray-800/80 px-3 py-1 rounded-full">
                    Demo: Assessment → Study Plan
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose GoSATPrep?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Focus on what matters most for your SAT success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                <Target className="text-blue-600 dark:text-blue-400 w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Target only what you need — skip wasted prep
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Stop studying random topics. Focus exactly where points are gained.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                <BarChart3 className="text-blue-600 dark:text-blue-400 w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Track your improvements with real analytics
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Know if you're improving before your next test.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                <Clock className="text-blue-600 dark:text-blue-400 w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Get a personalized mock test designed for you
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                No more generic tests that don't reflect your weaknesses.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                <TrendingUp className="text-blue-600 dark:text-blue-400 w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Predict your SAT score based on performance
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Always know what score you're trending toward.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A simple, proven approach to SAT success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-300 dark:from-blue-500 dark:to-blue-800 -z-10"></div>
                  )}
                  <div className="text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-950 relative">
                      <Icon className="text-blue-600 dark:text-blue-400 w-10 h-10" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Trusted by Students
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-4">
              See how students are achieving their target scores
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 font-medium">
              Used by students preparing for the Digital SAT in 2025 and beyond
            </p>
          </div>
        </div>

        {/* Horizontally Scrollable Student Cards - Full Width */}
        <div className="mb-4 relative w-full">
            {/* Left Arrow */}
            <button
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all ${
                canScrollLeft ? 'opacity-100 cursor-pointer' : 'opacity-0 cursor-default pointer-events-none'
              }`}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6 text-gray-900 dark:text-white" />
            </button>

            {/* Right Arrow */}
            <button
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-800 rounded-full p-3 shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all ${
                canScrollRight ? 'opacity-100 cursor-pointer' : 'opacity-0 cursor-default pointer-events-none'
              }`}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6 text-gray-900 dark:text-white" />
            </button>

            {/* Scrollable Container */}
            <div
              ref={scrollContainerRef}
              onScroll={checkScrollability}
              className="overflow-x-auto scrollbar-hide px-16"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <style>{`
                .scrollbar-hide::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <div className="flex gap-6 min-w-max px-4 pb-4">
                {[
                  { name: 'Sarah M.', rating: 5, score: 1450, comment: 'Improved by 180 points!' },
                  { name: 'James K.', rating: 5, score: 1520, comment: 'Got into my dream school!' },
                  { name: 'Emily R.', rating: 5, score: 1380, comment: 'Best study plan ever' },
                  { name: 'Michael T.', rating: 5, score: 1480, comment: 'Mock tests were spot on' },
                  { name: 'Jessica L.', rating: 5, score: 1420, comment: 'Loved the AI tutor' },
                  { name: 'David P.', rating: 5, score: 1500, comment: 'Exceeded my target score' },
                  { name: 'Alexandra C.', rating: 5, score: 1390, comment: 'Personalized plan worked perfectly' },
                  { name: 'Ryan B.', rating: 5, score: 1460, comment: 'Score prediction was accurate' },
                  { name: 'Sophia H.', rating: 5, score: 1440, comment: 'Practice questions were great' },
                  { name: 'Noah W.', rating: 5, score: 1510, comment: 'Highly recommend!' },
                ].map((student, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-64 bg-white dark:bg-gray-800 rounded-xl p-6 pb-8 shadow-lg border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < student.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-gray-300 dark:text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {student.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 italic">
                      {student.comment}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">SAT Score:</span>
                      <span className="text-xl font-bold text-blue-600 dark:text-blue-500">
                        {student.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        {/* Text Testimonials */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 italic">
                "I improved from a 1050 → 1280 using GoSATPrep's personalized plan"
              </p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">— Marcus Chen</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 italic">
                "The mock test felt exactly like the real SAT, and I saw exactly where I was weak"
              </p>
              <p className="text-sm font-semibold text-gray-900 dark:text-white">— Olivia Martinez</p>
            </div>
          </div>
        </div>
      </section>

      {/* A Personalized SAT Prep System That Adapts As You Learn */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              A Personalized SAT Prep System That Adapts As You Learn
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Three powerful tools working together to help you reach your target score
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sub-block 1: Your Study Plan */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <Brain className="text-blue-600 w-8 h-8" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Your Study Plan</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Your custom plan adapts to your progress and focuses only on topics where you lose points.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Algebra Basics</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">10 questions</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-blue-600 dark:text-blue-400">In Progress</div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg opacity-60">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Reading Comprehension</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">8 passages</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-500">Locked</div>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-lg opacity-60">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">Grammar Rules</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">12 lessons</div>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-500">Locked</div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Predicted Score</span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-500">1450</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">Target: 1600</div>
              </div>
            </div>

            {/* Sub-block 2: Adaptive Mock Tests */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-blue-600 w-8 h-8" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Adaptive Mock Tests</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Every mock test is generated based on your skill level — no two students get the same test.
              </p>
              <div className="space-y-6">
                <div className="text-center py-6 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                  <div className="text-5xl font-bold text-blue-600 dark:text-blue-500 mb-2">1420</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Your Score</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">720</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Math</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">700</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">English</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Completion Rate</span>
                    <span className="font-semibold text-gray-900 dark:text-white">98%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <TrendingUp className="text-green-500 w-5 h-5" />
                    <span>+80 points from last test</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-block 3: Continuous Improvement */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="text-blue-600 w-8 h-8" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Continuous Improvement</h3>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                As you progress, your predicted score updates and your plan evolves automatically.
              </p>
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">Your Journey</span>
                  <span className="text-sm text-gray-500 dark:text-gray-500">8 weeks</span>
                </div>
                <div className="relative">
                  <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="absolute left-0 top-1/2 h-1 bg-blue-600 dark:bg-blue-500" style={{ width: '70%' }}></div>
                  <div className="relative flex justify-between">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold mb-2 ring-4 ring-blue-100 dark:ring-blue-950 text-xs">
                        ✓
                      </div>
                      <span className="text-xs font-medium text-gray-900 dark:text-white">1200</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold mb-2 ring-4 ring-blue-100 dark:ring-blue-950 text-xs">
                        ✓
                      </div>
                      <span className="text-xs font-medium text-gray-900 dark:text-white">1350</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold mb-2 ring-4 ring-blue-100 dark:ring-blue-950 animate-pulse text-xs">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-500">1450</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center text-white font-bold mb-2 text-xs">
                        4
                      </div>
                      <span className="text-xs font-medium text-gray-500">1550</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center mb-2">
                        <GraduationCap className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-medium text-gray-500">1600</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                    Track your progress from start to your perfect score
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Simple, Competitive Pricing
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Get unlimited access to all features at a fraction of the cost of traditional tutoring
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="grid md:grid-cols-2">
                {/* Pricing Info */}
                <div className="p-8 md:p-12 space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-950 rounded-full text-green-700 dark:text-green-300 text-sm font-medium mb-4">
                      <DollarSign size={16} />
                      <span>Best Value</span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Premium Plan</h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-blue-600 dark:text-blue-500">$14.99</span>
                      <span className="text-gray-600 dark:text-gray-400">/month</span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">Cancel anytime</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 italic">
                      If you don't see improvement, cancel anytime — no questions asked.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Compare to traditional tutoring at <span className="font-semibold">$50-100/hour</span>
                    </p>
                    {loading ? (
                      <Loading size="md" />
                    ) : user ? (
                      <Link
                        to="/dashboard"
                        className="inline-flex items-center justify-center gap-2 w-full text-lg px-6 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95"
                      >
                        Go to Dashboard
                        <ArrowRight className="ml-2" size={20} />
                      </Link>
                    ) : (
                      <Link
                        to="/signup"
                        className="inline-flex items-center justify-center gap-2 w-full text-lg px-6 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95"
                      >
                        Start For Free
                        <ArrowRight className="ml-2" size={20} />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Features List */}
                <div className="p-8 md:p-12 bg-gray-50 dark:bg-gray-900">
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Everything included:</h4>
                  <ul className="space-y-4">
                    {pricingFeatures.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className="text-blue-600 dark:text-blue-500 w-5 h-5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Everything you need to know about GoSATPrep
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5">
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your SAT Score?
          </h2>
          <p className="text-xl text-blue-100 mb-4">
            Achieve your dream score with personalized AI-powered preparation
          </p>
          <p className="text-base text-blue-200 mb-10 font-medium">
            Join thousands of students improving their scores every day.
          </p>
          {loading ? (
            <Loading size="md" />
          ) : user ? (
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:ring-offset-2 active:scale-95 shadow-2xl"
            >
              Go to Dashboard
              <ArrowRight className="ml-2" size={20} />
            </Link>
          ) : (
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:ring-offset-2 active:scale-95 shadow-2xl"
            >
              Start For Free
              <ArrowRight className="ml-2" size={20} />
            </Link>
          )}
          <div className="space-y-3 mt-6">
            <p className="text-blue-200 text-sm">No credit card required • Cancel anytime</p>
            <div className="flex items-center justify-center gap-4 text-blue-200 text-xs">
              <div className="flex items-center gap-1">
                <Lock className="w-4 h-4" />
                <span>Secure & encrypted</span>
              </div>
              <span>•</span>
              <span>No spam, ever</span>
              <span>•</span>
              <span>Privacy protected</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
