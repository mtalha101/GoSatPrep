import { Bot, Brain, Lightbulb, MessageSquare, Sparkles, Target, TrendingUp, Zap } from 'lucide-react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Footer from '../components/layout/Footer';

export default function AITutorFeaturePage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'AI Tutor - Go SAT Prep';
  const pageDescription = 'Experience personalized AI tutoring that adapts to your learning style. Get instant help during lessons and practice tests with context-aware explanations and hints.';
  const logoUrl = `${siteUrl}/logo.png`;

  const lessonFeatures = [
    {
      icon: MessageSquare,
      title: 'Context-Aware Assistance',
      description: 'The AI Tutor knows exactly which topic and subtopic you\'re studying, providing relevant explanations tailored to your current lesson.',
    },
    {
      icon: Brain,
      title: 'Instant Explanations',
      description: 'Get immediate answers to your questions with detailed explanations that break down complex concepts into easy-to-understand steps.',
    },
    {
      icon: Sparkles,
      title: 'Persistent Chat History',
      description: 'Your conversation history is saved, so you can return to previous discussions and pick up where you left off.',
    },
    {
      icon: Lightbulb,
      title: 'Learning Reinforcement',
      description: 'Ask for examples, practice problems, or clarifications to reinforce your understanding of each concept.',
    },
  ];

  const practiceFeatures = [
    {
      icon: Target,
      title: 'Question-Specific Hints',
      description: 'Get personalized hints for the exact question you\'re working on, without revealing the answer, helping you learn the problem-solving process.',
    },
    {
      icon: Zap,
      title: 'Real-Time Help',
      description: 'Stuck on a problem? Ask the AI Tutor for help during your practice test and get instant guidance to keep you moving forward.',
    },
    {
      icon: TrendingUp,
      title: 'Concept Breakdown',
      description: 'Understand not just the answer, but why it\'s correct. Get step-by-step breakdowns that teach you the underlying concepts.',
    },
    {
      icon: Bot,
      title: 'Adaptive Feedback',
      description: 'The tutor adapts its explanations based on your question, providing more detail when you need it and staying concise when you\'re on track.',
    },
  ];

  const benefits = [
    {
      title: '24/7 Availability',
      description: 'Get help whenever you need it, day or night. No waiting for office hours or scheduling appointments.',
    },
    {
      title: 'Personalized Learning',
      description: 'The AI adapts to your learning pace and style, providing explanations in the way that works best for you.',
    },
    {
      title: 'Immediate Feedback',
      description: 'No more waiting for responses. Get instant help and clarification to keep your learning momentum going.',
    },
    {
      title: 'Build Confidence',
      description: 'Practice asking questions and receiving help in a judgment-free environment, building confidence for test day.',
    },
    {
      title: 'Learn at Your Own Pace',
      description: 'Take your time understanding concepts without pressure. The AI Tutor is patient and always ready to explain again.',
    },
    {
      title: 'Master Problem-Solving',
      description: 'Learn not just what the answer is, but how to arrive at it. Develop critical thinking skills that apply beyond the SAT.',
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
        <meta property="og:url" content={`${siteUrl}/features/ai-tutor`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/features/ai-tutor`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/features/ai-tutor`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
              <Bot className="text-blue-600 dark:text-blue-400 w-10 h-10" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              AI Tutor
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Your personal SAT tutor, available 24/7 to help you understand concepts, solve problems, and master the SAT
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Go SAT Prep's AI Tutor is your personal learning companion, available whenever you need help. Whether you're working through a lesson or practicing problems, the AI Tutor provides context-aware assistance that adapts to your learning needs.
            </p>
            <p>
              Unlike traditional tutoring, our AI Tutor knows exactly what you're studying and can provide targeted help for your specific question or topic. It doesn't just give you answers—it teaches you how to think through problems and understand concepts deeply.
            </p>
            <p>
              With instant responses, persistent conversation history, and personalized explanations, the AI Tutor ensures you never get stuck and can always move forward with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* AI Tutor in Lessons Section */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              AI Tutor in Lessons
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Get instant help while studying with context-aware tutoring that understands what you're learning
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {lessonFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400 w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">How It Works in Lessons</h3>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold mb-1">Start Your Lesson</p>
                  <p className="text-gray-600 dark:text-gray-400">As you read through lesson content, the AI Tutor panel appears alongside, ready to help.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold mb-1">Ask Questions</p>
                  <p className="text-gray-600 dark:text-gray-400">Ask about concepts, request examples, or get clarification on any part of the lesson.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold mb-1">Get Context-Aware Answers</p>
                  <p className="text-gray-600 dark:text-gray-400">The tutor understands your current topic and provides relevant explanations tailored to your lesson.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold mb-1">Continue the Conversation</p>
                  <p className="text-gray-600 dark:text-gray-400">Your chat history is saved, so you can return later and continue where you left off.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tutor in Practice Tests Section */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              AI Tutor in Practice Tests
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Get instant hints and explanations while practicing, without spoiling the answer
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {practiceFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-950 mb-4">
                    <Icon className="text-blue-600 dark:text-blue-400 w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">How It Works in Practice</h3>
            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold mb-1">Work on a Problem</p>
                  <p className="text-gray-600 dark:text-gray-400">As you attempt practice questions, the AI Tutor button is always available for help.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold mb-1">Ask for a Hint</p>
                  <p className="text-gray-600 dark:text-gray-400">Request a hint without getting the full answer, helping you learn the problem-solving approach.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <p className="font-semibold mb-1">Get Step-by-Step Guidance</p>
                  <p className="text-gray-600 dark:text-gray-400">Receive explanations that break down the problem and guide you toward the solution.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <p className="font-semibold mb-1">Learn the Concept</p>
                  <p className="text-gray-600 dark:text-gray-400">Understand the underlying concepts so you can apply them to similar problems in the future.</p>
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
              Why Students Love AI Tutor
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Discover the advantages that make AI Tutor an essential part of your SAT prep journey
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
            Ready to Experience AI Tutoring?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-8">
            Start your free assessment and access the AI Tutor along with all our premium features
          </p>
          <div className="flex justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-lg font-medium transition-all duration-200 bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 active:scale-95 shadow-lg hover:shadow-xl"
            >
              Start Free Assessment
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

