import { ArrowRight, BookOpen, Brain, CheckCircle2, Clock, MessageSquare, Target, TrendingUp, Zap, HelpCircle, Filter } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

export default function PracticeTestsFeaturePage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'Practice Tests - Go SAT Prep';
  const pageDescription = 'Practice specific SAT topics and subtopics with customizable difficulty levels. Get instant feedback, detailed explanations, and AI-powered hints to master each concept.';
  const logoUrl = `${siteUrl}/logo.png`;

  const practiceFeatures = [
    {
      icon: Target,
      title: 'Topic-Specific Practice',
      description: 'Focus on specific topics and subtopics you need to master. Practice exactly what you need to improve, not random questions.',
    },
    {
      icon: Filter,
      title: 'Customizable Difficulty',
      description: 'Choose your difficulty level (easy, medium, or hard) to practice at the right challenge level for your current skills.',
    },
    {
      icon: MessageSquare,
      title: 'AI Tutor Integration',
      description: 'Get real-time help from the AI Tutor while practicing. Ask for hints, explanations, or clarifications without leaving the test.',
    },
    {
      icon: CheckCircle2,
      title: 'Instant Feedback',
      description: 'See immediate results with detailed explanations for each question. Understand not just what you got wrong, but why.',
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Select Your Practice Area',
      description: 'Choose a topic and subtopic from your study plan or browse available topics. Select your preferred difficulty level.',
      icon: Target,
    },
    {
      step: 2,
      title: 'Generate Your Practice Test',
      description: 'Our AI generates 10 personalized questions tailored to your selected topic, subtopic, and difficulty level.',
      icon: Zap,
    },
    {
      step: 3,
      title: 'Practice with AI Support',
      description: 'Work through questions at your own pace. Use the integrated AI Tutor anytime you need hints or explanations.',
      icon: MessageSquare,
    },
    {
      step: 4,
      title: 'Review & Learn',
      description: 'After completing the practice test, review all questions with detailed explanations and understand your mistakes.',
      icon: BookOpen,
    },
    {
      step: 5,
      title: 'Track Your Progress',
      description: 'Your performance is automatically tracked and integrated with your study plan, helping you see improvement over time.',
      icon: TrendingUp,
    },
  ];

  const aiFeatures = [
    {
      icon: HelpCircle,
      title: 'Get Hints',
      description: 'Stuck on a question? Ask the AI Tutor for a hint that guides you toward the solution without giving away the answer.',
    },
    {
      icon: Brain,
      title: 'Concept Explanations',
      description: 'Request detailed explanations of concepts related to the question to deepen your understanding.',
    },
    {
      icon: MessageSquare,
      title: 'Interactive Chat',
      description: 'Have a conversation with the AI Tutor right in the practice test interface. Ask follow-up questions and get clarifications.',
    },
    {
      icon: Zap,
      title: 'Context-Aware Help',
      description: 'The AI knows exactly which question and topic you\'re working on, providing relevant, targeted assistance.',
    },
  ];

  const benefits = [
    {
      title: 'Focused Learning',
      description: 'Practice exactly what you need. Focus on weak areas or reinforce strong ones with targeted practice tests.',
    },
    {
      title: 'Self-Paced Practice',
      description: 'No time limits. Take your time to understand each question and learn at your own comfortable pace.',
    },
    {
      title: 'Immediate Understanding',
      description: 'Get instant feedback and explanations. Don\'t wait - understand your mistakes right away and learn from them.',
    },
    {
      title: 'Build Confidence',
      description: 'Practice specific topics repeatedly until you master them. Build confidence through targeted, focused practice.',
    },
    {
      title: 'Study Plan Integration',
      description: 'Practice tests are automatically integrated with your personalized study plan, tracking progress toward your goals.',
    },
    {
      title: 'Adaptive Difficulty',
      description: 'Start at a difficulty level that matches your skills. As you improve, challenge yourself with harder questions.',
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
        <meta property="og:url" content={`${siteUrl}/features/practice-tests`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/features/practice-tests`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/features/practice-tests`} />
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
              Practice Tests
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Master specific topics with targeted practice, instant feedback, and AI-powered support
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Practice Tests let you focus on specific topics and subtopics you need to master. Unlike full-length mock tests, practice tests are designed for targeted learning - you choose the topic, subtopic, and difficulty level to practice exactly what you need.
            </p>
            <p>
              Each practice test consists of 10 carefully crafted questions tailored to your selections. As you work through the questions, you have full access to the AI Tutor for hints, explanations, and clarifications - all without leaving the test interface.
            </p>
            <p>
              After completing a practice test, get instant feedback with detailed explanations for every question. Your performance is automatically tracked and integrated with your study plan, helping you see your progress and identify areas that need more practice.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What Makes Practice Tests Special
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Features designed for focused, effective learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {practiceFeatures.map((feature) => {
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
              How Practice Tests Work
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A simple five-step process to targeted practice and improvement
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

      {/* AI Tutor Integration Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              AI Tutor Right in Your Practice Test
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Get real-time help without interrupting your practice flow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aiFeatures.map((feature) => {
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

      {/* Practice Test Format Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Practice Test Format
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Focused, targeted practice designed for learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <BookOpen className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Test Structure</h3>
              </div>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>10 questions</strong> per practice test</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>All <strong>multiple-choice</strong> format</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>No time limit</strong> - practice at your own pace</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Focus on <strong>one topic/subtopic</strong> at a time</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                  <CheckCircle2 className="text-blue-600 dark:text-blue-400 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Results & Feedback</h3>
              </div>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Instant results</strong> after completion</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span><strong>Detailed explanations</strong> for every question</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>See <strong>accuracy percentage</strong> and performance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 mt-1">•</span>
                  <span>Performance <strong>integrated with study plan</strong></span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Practice Tests Are Essential
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Benefits that help you master specific topics effectively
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
            Start Practicing Today
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Get your personalized study plan and start practicing specific topics with instant feedback and AI support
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

