import { ArrowRight, BarChart3, Clock, Target, TrendingUp, Zap, CheckCircle2, BookOpen, Timer, Award } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

export default function MockTestsFeaturePage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'Mock Tests - Go SAT Prep';
  const pageDescription = 'Take full-length SAT mock tests that mirror the real exam experience. Get detailed analytics, AI-powered score predictions, and comprehensive feedback to improve your performance.';
  const logoUrl = `${siteUrl}/logo.png`;

  const testFeatures = [
    {
      icon: BookOpen,
      title: 'Full-Length Practice',
      description: 'Complete SAT format with 44 questions across 2 modules, exactly matching the real exam structure and timing.',
    },
    {
      icon: Timer,
      title: 'Real-Time Timers',
      description: '35 minutes per module with countdown timers to help you manage your time effectively and simulate test conditions.',
    },
    {
      icon: Target,
      title: 'Automatic Resume',
      description: 'Life happens. Your progress is automatically saved, so you can resume exactly where you left off anytime.',
    },
    {
      icon: BarChart3,
      title: 'Detailed Analytics',
      description: 'Get comprehensive insights into your performance, including module breakdowns, topic analysis, and time management.',
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Start Your Test',
      description: 'Choose Math or English and begin your full-length mock test. The system automatically generates a personalized test based on your skill level.',
      icon: BookOpen,
    },
    {
      step: 2,
      title: 'Take the Test',
      description: 'Work through 44 questions across 2 modules. Each module has 35 minutes. Mix of multiple-choice and student-produced response questions.',
      icon: Timer,
    },
    {
      step: 3,
      title: 'Submit & Get Results',
      description: 'After completing both modules, get instant comprehensive results with score predictions, accuracy breakdowns, and detailed analytics.',
      icon: Award,
    },
    {
      step: 4,
      title: 'Review & Improve',
      description: 'Review every question with explanations, see your performance by topic and difficulty, and identify areas for improvement.',
      icon: TrendingUp,
    },
    {
      step: 5,
      title: 'Track Progress',
      description: 'Compare your scores across multiple attempts, watch your improvement over time, and see predicted scores for the real SAT.',
      icon: BarChart3,
    },
  ];

  const resultsFeatures = [
    {
      icon: Award,
      title: 'Score Predictions',
      description: 'Get both estimated and AI-powered predicted SAT scores based on your performance, helping you gauge your readiness.',
    },
    {
      icon: CheckCircle2,
      title: 'Accuracy Breakdown',
      description: 'See your overall accuracy and module-by-module performance to understand your strengths and weaknesses.',
    },
    {
      icon: Clock,
      title: 'Time Management',
      description: 'Analyze how you spent your time on each question and module to improve your pacing strategy.',
    },
    {
      icon: Target,
      title: 'Topic Performance',
      description: 'Review your performance by topic to identify which areas need more practice and focus.',
    },
    {
      icon: TrendingUp,
      title: 'Difficulty Analysis',
      description: 'See how you performed on easy, medium, and hard questions to understand your skill level across difficulty ranges.',
    },
    {
      icon: BookOpen,
      title: 'Question Review',
      description: 'Review every question with detailed explanations, correct answers, and understand what went wrong.',
    },
  ];

  const benefits = [
    {
      title: 'Realistic Test Experience',
      description: 'Experience the actual SAT format, timing, and question types to build confidence and reduce test-day anxiety.',
    },
    {
      title: 'Instant Feedback',
      description: 'Get immediate results and detailed analytics right after submission, not days or weeks later.',
    },
    {
      title: 'Flexible Scheduling',
      description: 'Take mock tests on your own time. Resume anytime if interrupted - your progress is always saved.',
    },
    {
      title: 'Personalized Insights',
      description: 'AI-powered analysis provides personalized feedback and score predictions tailored to your performance.',
    },
    {
      title: 'Track Your Growth',
      description: 'See your improvement over time with comprehensive performance tracking across all your mock tests.',
    },
    {
      title: 'Identify Weak Areas',
      description: 'Quickly identify topics and question types that need more practice through detailed performance breakdowns.',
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
        <meta property="og:url" content={`${siteUrl}/features/mock-tests`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/features/mock-tests`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/features/mock-tests`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
              <BookOpen className="text-blue-600 dark:text-blue-400 w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              Full-Length Mock Tests
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Experience the real SAT exam format with comprehensive analytics and AI-powered score predictions
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Mock tests are one of the most effective ways to prepare for the SAT. Our full-length mock tests replicate the actual exam experience, giving you realistic practice with the same format, timing, and question types you'll encounter on test day.
            </p>
            <p>
              Each mock test consists of 44 questions across 2 modules, with 35 minutes per module - exactly matching the real SAT structure. As you take the test, your progress is automatically saved, so you can pause and resume anytime without losing your work.
            </p>
            <p>
              After completing your test, you'll receive instant, comprehensive results with AI-powered score predictions, detailed performance analytics, and personalized feedback. Review every question with explanations to understand your mistakes and improve your performance.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What Makes Our Mock Tests Special
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Features that set our mock tests apart from other practice platforms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400 w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              How Mock Tests Work
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A simple five-step process from start to improvement
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Continuous vertical line connecting all steps - stops before last */}
            <div className="absolute left-8 top-8 w-0.5 bg-gradient-to-b from-blue-600 via-blue-500 to-blue-400 dark:from-blue-500 dark:via-blue-600 dark:to-blue-700 hidden md:block" style={{ height: 'calc(100% - 10rem)' }}></div>
            
            <div className="space-y-12">
              {howItWorks.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="relative flex flex-col md:flex-row gap-6 items-start">
                    {/* Step Number Circle */}
                    <div className="relative flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl z-10 relative border-4 border-white dark:border-gray-950">
                        {item.step}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-lg text-gray-700 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Test Format Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Mock Test Format
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Exact SAT structure for authentic practice experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <BookOpen className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Test Structure</h3>
              </div>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>44 questions total</strong> across 2 modules</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>22 questions per module</strong> (17 MCQ + 5 SPR)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>70 minutes total</strong> (35 minutes per module)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Questions range from <strong>easy to hard</strong> difficulty</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Target className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Question Types</h3>
              </div>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>MCQ (Multiple Choice):</strong> Questions 1-17 and 23-39 with 4 options (A, B, C, D)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>SPR (Student Produced Response):</strong> Questions 18-22 and 40-44 - enter your numeric answer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Covers all <strong>major SAT topics</strong> and subtopics</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Real-time progress</strong> saving every 10 seconds</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results & Analytics Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Comprehensive Results & Analytics
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Get instant, detailed insights into your performance
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resultsFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400 w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Mock Tests Are Essential
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Benefits that help you prepare effectively for test day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Test Your Skills?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Take a full-length mock test and get comprehensive analytics to boost your SAT score
          </p>
          <div className="flex justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95 shadow-lg hover:shadow-xl"
            >
              Start Free Assessment
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

