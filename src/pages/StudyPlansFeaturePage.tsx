import { ArrowRight, BookOpen, Brain, LineChart, Target, TrendingUp, Zap } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

export default function StudyPlansFeaturePage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'Personalized Study Plans - Go SAT Prep';
  const pageDescription = 'Get a customized SAT study plan tailored to your strengths and weaknesses. Track your progress, see predicted scores, and follow a structured path to your target score.';
  const logoUrl = `${siteUrl}/logo.png`;

  const planFeatures = [
    {
      icon: Target,
      title: 'Based on Your Assessment',
      description: 'Your study plan is generated from your diagnostic test results, identifying exactly where you need the most improvement.',
    },
    {
      icon: LineChart,
      title: 'Score Predictions',
      description: 'See your predicted SAT score based on your performance, with goals set to help you reach your target.',
    },
    {
      icon: BookOpen,
      title: 'Structured Roadmap',
      description: 'Follow a clear sequence of lessons and practice tests designed to build your skills progressively.',
    },
    {
      icon: TrendingUp,
      title: 'Adaptive & Updatable',
      description: 'Your plan evolves as you progress. Complete it and get a new plan tailored to your improved performance.',
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Take the Assessment',
      description: 'Complete a quick 10-minute diagnostic test in Math and/or English to identify your current skill level and weak areas.',
      icon: Target,
    },
    {
      step: 2,
      title: 'Get Your Plan',
      description: 'Our AI analyzes your results and creates a personalized study plan with your predicted score and target goals.',
      icon: Brain,
    },
    {
      step: 3,
      title: 'Follow the Roadmap',
      description: 'Work through lessons and practice tests in the recommended order, focusing on topics where you need improvement.',
      icon: BookOpen,
    },
    {
      step: 4,
      title: 'Track Progress',
      description: 'Watch your predicted score improve as you complete items. See your progress visualized on the dashboard.',
      icon: TrendingUp,
    },
    {
      step: 5,
      title: 'Get Your Next Plan',
      description: 'Once you complete your study plan, generate a new one based on your improved performance and updated goals.',
      icon: ArrowRight,
    },
  ];

  const benefits = [
    {
      title: 'Focus on What Matters',
      description: 'No wasted time on topics you already know. Your plan targets only the areas that will boost your score.',
    },
    {
      title: 'Clear Path Forward',
      description: 'Never wonder what to study next. Your roadmap shows exactly which lessons and practices to complete.',
    },
    {
      title: 'Trackable Progress',
      description: 'See your improvement in real-time with predicted scores and visual progress indicators.',
    },
    {
      title: 'Build Confidence',
      description: 'Follow a structured plan that builds from your current level, helping you gain confidence as you progress.',
    },
    {
      title: 'Goal-Oriented',
      description: 'Work toward a specific target score with milestones and checkpoints along the way.',
    },
    {
      title: 'Adaptive Learning',
      description: 'Your plan adapts to your progress, ensuring you\'re always working at the right difficulty level.',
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
        <meta property="og:url" content={`${siteUrl}/features/study-plans`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/features/study-plans`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/features/study-plans`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
              <Target className="text-blue-600 dark:text-blue-400 w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              Personalized Study Plans
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Your customized roadmap to SAT success, tailored to your strengths and weaknesses
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Every student is different, and so should be their SAT preparation. Go SAT Prep's Personalized Study Plans are AI-generated roadmaps designed specifically for your skill level, targeting only the topics where you need improvement.
            </p>
            <p>
              Based on your diagnostic assessment results, your study plan identifies weak areas, sets realistic score goals, and creates a structured sequence of lessons and practice tests. As you progress, your plan adapts to reflect your improvement, ensuring you're always working on what matters most for your score.
            </p>
            <p>
              No more studying random topics or wondering what to focus on next. Your study plan provides clear direction, tracks your progress, and helps you reach your target score efficiently.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What Makes Our Study Plans Special
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Features that set personalized study plans apart from generic preparation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {planFeatures.map((feature) => {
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
              How Personalized Study Plans Work
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A simple five-step process to get your customized learning path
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

      {/* Study Plan Structure Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What's Inside Your Study Plan
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A comprehensive roadmap with everything you need to succeed
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <LineChart className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Score Predictions</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Your study plan includes:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Current predicted SAT score</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Target score goal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Progress tracking toward your goal</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Target className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Focus Areas</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Your plan identifies and targets:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Topics where you need improvement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Specific subtopics to master</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Difficulty levels appropriate for your skill</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <BookOpen className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Lessons & Practice</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A structured sequence of:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Interactive lessons with AI tutoring</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Practice tests for each topic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Progressive difficulty building</span>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <Zap className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Adaptive Updates</h3>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Your plan evolves with you:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Predicted score updates as you progress</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>New plan generation after completion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Continuous improvement tracking</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Personalized Study Plans Work
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Benefits that help you study more efficiently and effectively
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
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
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get Your Personalized Study Plan Today
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Take our free assessment and receive a customized roadmap designed just for you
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

